import React from "react";
import { 
  Card, 
  CardBody, 
  Button, 
  Textarea, 
  Input,
  Tooltip,
  Divider,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Tabs,
  Tab,
  Chip
} from "@heroui/react";
import { Icon } from "@iconify/react";
import CryptoJS from "crypto-js";

interface Note {
  id: string;
  title: string;
  content: string;
  isEncrypted: boolean;
  lastModified: Date;
}

export const SmartNotepad = () => {
  const [notes, setNotes] = React.useState<Note[]>(() => {
    const savedNotes = localStorage.getItem("secureNotes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });
  
  const [currentNote, setCurrentNote] = React.useState<Note>({
    id: "",
    title: "",
    content: "",
    isEncrypted: false,
    lastModified: new Date()
  });
  
  const [encryptionKey, setEncryptionKey] = React.useState("");
  const [showEncryptionKey, setShowEncryptionKey] = React.useState(false);
  const [error, setError] = React.useState("");
  const [saveStatus, setSaveStatus] = React.useState("");
  const [activeTab, setActiveTab] = React.useState<"editor" | "notes">("editor");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [categories, setCategories] = React.useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = React.useState<string>("");
  const [newCategory, setNewCategory] = React.useState<string>("");
  const [showCategoryModal, setShowCategoryModal] = React.useState<boolean>(false);
  
  // Save notes to localStorage whenever they change
  React.useEffect(() => {
    localStorage.setItem("secureNotes", JSON.stringify(notes));
  }, [notes]);
  
  // Auto-save timer
  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (currentNote.title || currentNote.content) {
        handleSaveNote();
      }
    }, 5000);
    
    return () => clearTimeout(timer);
  }, [currentNote]);
  
  // Load categories from notes
  React.useEffect(() => {
    const noteCategories = notes
      .map(note => note.category)
      .filter((category): category is string => !!category);
    
    setCategories([...new Set(noteCategories)]);
  }, [notes]);

  // Add category to current note
  const addCategoryToNote = (category: string) => {
    setCurrentNote(prev => ({
      ...prev,
      category
    }));
    setSelectedCategory(category);
  };

  // Create new category
  const handleCreateCategory = () => {
    if (newCategory.trim()) {
      setCategories(prev => [...prev, newCategory.trim()]);
      addCategoryToNote(newCategory.trim());
      setNewCategory("");
      setShowCategoryModal(false);
    }
  };

  const createNewNote = () => {
    setCurrentNote({
      id: generateId(),
      title: "",
      content: "",
      isEncrypted: false,
      lastModified: new Date()
    });
    setEncryptionKey("");
    setError("");
    setSaveStatus("");
    setActiveTab("editor");
  };
  
  const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  };
  
  const handleSaveNote = () => {
    if (!currentNote.title) {
      setError("Please enter a title for your note");
      return;
    }
    
    if (currentNote.isEncrypted && !encryptionKey) {
      setError("Please enter an encryption key");
      return;
    }
    
    setError("");
    
    const updatedNote = {
      ...currentNote,
      content: currentNote.isEncrypted ? encryptContent(currentNote.content, encryptionKey) : currentNote.content,
      lastModified: new Date()
    };
    
    setNotes(prevNotes => {
      const existingNoteIndex = prevNotes.findIndex(note => note.id === currentNote.id);
      
      if (existingNoteIndex >= 0) {
        const updatedNotes = [...prevNotes];
        updatedNotes[existingNoteIndex] = updatedNote;
        return updatedNotes;
      } else {
        return [...prevNotes, updatedNote];
      }
    });
    
    setSaveStatus("Note saved successfully");
    setTimeout(() => setSaveStatus(""), 2000);
  };
  
  const handleDeleteNote = (id: string) => {
    setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
    
    if (currentNote.id === id) {
      createNewNote();
    }
  };
  
  const handleNoteSelect = (note: Note) => {
    // If current note has unsaved changes, confirm before switching
    if ((currentNote.title || currentNote.content) && currentNote.id !== note.id) {
      if (window.confirm("You have unsaved changes. Do you want to discard them?")) {
        loadNote(note);
      }
    } else {
      loadNote(note);
    }
  };
  
  const loadNote = (note: Note) => {
    if (note.isEncrypted) {
      setCurrentNote({
        ...note,
        content: "" // Clear content until decryption key is provided
      });
      setEncryptionKey("");
      setShowEncryptionKey(true);
    } else {
      setCurrentNote(note);
      setEncryptionKey("");
      setShowEncryptionKey(false);
    }
    
    setError("");
    setSaveStatus("");
    setActiveTab("editor");
  };
  
  const handleDecrypt = () => {
    if (!encryptionKey) {
      setError("Please enter the decryption key");
      return;
    }
    
    try {
      const decryptedContent = decryptContent(currentNote.content, encryptionKey);
      setCurrentNote(prev => ({
        ...prev,
        content: decryptedContent
      }));
      setShowEncryptionKey(false);
      setError("");
    } catch (err) {
      setError("Incorrect decryption key");
    }
  };
  
  const encryptContent = (content: string, key: string): string => {
    return CryptoJS.AES.encrypt(content, key).toString();
  };
  
  const decryptContent = (encryptedContent: string, key: string): string => {
    const decrypted = CryptoJS.AES.decrypt(encryptedContent, key).toString(CryptoJS.enc.Utf8);
    if (!decrypted) {
      throw new Error("Decryption failed");
    }
    return decrypted;
  };
  
  const toggleEncryption = () => {
    setCurrentNote(prev => ({
      ...prev,
      isEncrypted: !prev.isEncrypted
    }));
    
    if (!currentNote.isEncrypted) {
      setShowEncryptionKey(true);
    } else {
      setShowEncryptionKey(false);
      setEncryptionKey("");
    }
  };
  
  const exportNotes = () => {
    const dataStr = JSON.stringify(notes, null, 2);
    const dataUri = "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `secure-notes-${new Date().toISOString().slice(0, 10)}.json`;
    
    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  };
  
  const importNotes = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedNotes = JSON.parse(e.target?.result as string);
        
        if (Array.isArray(importedNotes)) {
          // Validate imported notes structure
          const validNotes = importedNotes.filter(note => 
            note.id && note.title && typeof note.isEncrypted === "boolean"
          );
          
          setNotes(prevNotes => [...prevNotes, ...validNotes]);
          alert(`Successfully imported ${validNotes.length} notes`);
        } else {
          throw new Error("Invalid format");
        }
      } catch (err) {
        alert("Failed to import notes. Invalid file format.");
      }
    };
    reader.readAsText(file);
    
    // Reset the input
    event.target.value = "";
  };
  
  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleString();
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardBody>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Smart Notepad</h2>
            <div className="flex gap-2">
              <input
                type="file"
                id="import-notes"
                accept=".json"
                onChange={importNotes}
                className="hidden"
              />
              <Dropdown>
                <DropdownTrigger>
                  <Button
                    variant="flat"
                    startContent={<Icon icon="lucide:more-horizontal" />}
                  >
                    Options
                  </Button>
                </DropdownTrigger>
                <DropdownMenu aria-label="Note options">
                  <DropdownItem
                    key="export"
                    startContent={<Icon icon="lucide:download" />}
                    onPress={exportNotes}
                  >
                    Export Notes
                  </DropdownItem>
                  <DropdownItem
                    key="import"
                    startContent={<Icon icon="lucide:upload" />}
                    onPress={() => document.getElementById("import-notes")?.click()}
                  >
                    Import Notes
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
              
              <Button
                color="primary"
                onPress={createNewNote}
                startContent={<Icon icon="lucide:plus" />}
              >
                New Note
              </Button>
            </div>
          </div>
          
          <Tabs 
            aria-label="Notepad options" 
            selectedKey={activeTab}
            onSelectionChange={(key) => setActiveTab(key as "editor" | "notes")}
            color="primary"
            variant="underlined"
          >
            <Tab 
              key="editor" 
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:edit-3" />
                  <span>Editor</span>
                </div>
              }
            >
              <div className="pt-4 space-y-4">
                <div className="flex flex-col md:flex-row gap-4">
                  <Input
                    label="Note Title"
                    placeholder="Enter note title"
                    value={currentNote.title}
                    onValueChange={(value) => setCurrentNote(prev => ({ ...prev, title: value }))}
                    className="flex-1"
                  />
                  
                  <div className="flex items-center gap-2">
                    <Dropdown>
                      <DropdownTrigger>
                        <Button
                          variant="flat"
                        >
                          {currentNote.category || "No Category"}
                        </Button>
                      </DropdownTrigger>
                      <DropdownMenu aria-label="Category selection">
                        {categories.map(category => (
                          <DropdownItem
                            key={category}
                            onPress={() => addCategoryToNote(category)}
                          >
                            {category}
                          </DropdownItem>
                        ))}
                        <DropdownItem
                          key="new"
                          onPress={() => setShowCategoryModal(true)}
                          startContent={<Icon icon="lucide:plus" />}
                        >
                          New Category
                        </DropdownItem>
                      </DropdownMenu>
                    </Dropdown>
                    
                    <Button
                      variant={currentNote.isEncrypted ? "solid" : "flat"}
                      color={currentNote.isEncrypted ? "success" : "default"}
                      onPress={toggleEncryption}
                      startContent={<Icon icon={currentNote.isEncrypted ? "lucide:lock" : "lucide:unlock"} />}
                    >
                      {currentNote.isEncrypted ? "Encrypted" : "Not Encrypted"}
                    </Button>
                    
                    <Button
                      color="primary"
                      onPress={handleSaveNote}
                      startContent={<Icon icon="lucide:save" />}
                    >
                      Save
                    </Button>
                  </div>
                </div>
                
                {showEncryptionKey && (
                  <div className="flex gap-2">
                    <Input
                      type="password"
                      label="Encryption Key"
                      placeholder={currentNote.content ? "Enter key to decrypt" : "Enter key to encrypt"}
                      value={encryptionKey}
                      onValueChange={setEncryptionKey}
                      className="flex-1"
                    />
                    
                    {currentNote.content && (
                      <Button
                        color="primary"
                        onPress={handleDecrypt}
                        className="mt-6"
                      >
                        Decrypt
                      </Button>
                    )}
                  </div>
                )}
                
                {error && (
                  <div className="text-danger text-sm">{error}</div>
                )}
                
                {saveStatus && (
                  <div className="text-success text-sm">{saveStatus}</div>
                )}
                
                <Textarea
                  label="Note Content"
                  placeholder="Write your note here..."
                  value={currentNote.content}
                  onValueChange={(value) => setCurrentNote(prev => ({ ...prev, content: value }))}
                  minRows={16}
                  isDisabled={currentNote.isEncrypted && showEncryptionKey}
                />
                
                {currentNote.id && currentNote.lastModified && (
                  <div className="flex justify-between items-center">
                    <div className="text-xs text-foreground-500">
                      Last modified: {formatDate(currentNote.lastModified)}
                    </div>
                    
                    {currentNote.id && (
                      <Button
                        size="sm"
                        color="danger"
                        variant="light"
                        onPress={() => {
                          if (window.confirm("Are you sure you want to delete this note?")) {
                            handleDeleteNote(currentNote.id);
                          }
                        }}
                        startContent={<Icon icon="lucide:trash-2" />}
                      >
                        Delete Note
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </Tab>
            
            <Tab 
              key="notes" 
              title={
                <div className="flex items-center gap-2">
                  <Icon icon="lucide:list" />
                  <span>My Notes</span>
                  <Chip size="sm" variant="flat">{notes.length}</Chip>
                </div>
              }
            >
              <div className="pt-4 space-y-4">
                <Input
                  placeholder="Search notes..."
                  value={searchQuery}
                  onValueChange={setSearchQuery}
                  startContent={<Icon icon="lucide:search" />}
                />
                
                {filteredNotes.length === 0 ? (
                  <div className="text-center py-8">
                    <Icon icon="lucide:file-text" className="mx-auto text-foreground-300" width={48} height={48} />
                    <p className="mt-2 text-foreground-500">
                      {notes.length === 0 ? "No notes yet. Create your first note!" : "No notes match your search."}
                    </p>
                    {notes.length === 0 && (
                      <Button
                        color="primary"
                        variant="flat"
                        onPress={createNewNote}
                        className="mt-4"
                        startContent={<Icon icon="lucide:plus" />}
                      >
                        Create Note
                      </Button>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {filteredNotes.map(note => (
                      <Card 
                        key={note.id} 
                        isPressable 
                        onPress={() => handleNoteSelect(note)}
                        className="border border-default-200"
                      >
                        <CardBody className="p-4">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <Icon 
                                icon={note.isEncrypted ? "lucide:lock" : "lucide:file-text"} 
                                className={note.isEncrypted ? "text-success" : "text-primary"}
                              />
                              <h3 className="font-medium">{note.title}</h3>
                              {note.isEncrypted && (
                                <Chip size="sm" color="success" variant="flat">Encrypted</Chip>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <Tooltip content="Delete note">
                                <Button
                                  size="sm"
                                  isIconOnly
                                  variant="light"
                                  color="danger"
                                  onPress={(e) => {
                                    e.stopPropagation();
                                    if (window.confirm("Are you sure you want to delete this note?")) {
                                      handleDeleteNote(note.id);
                                    }
                                  }}
                                >
                                  <Icon icon="lucide:trash-2" />
                                </Button>
                              </Tooltip>
                            </div>
                          </div>
                          <div className="text-xs text-foreground-500 mt-2">
                            Last modified: {formatDate(new Date(note.lastModified))}
                          </div>
                        </CardBody>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </Tab>
          </Tabs>
        </CardBody>
      </Card>
      
      <Card>
        <CardBody>
          <h3 className="text-lg font-medium mb-3">Notepad Features</h3>
          <ul className="space-y-2 text-sm text-foreground-600">
            <li className="flex items-start gap-2">
              <Icon icon="lucide:check" className="text-success mt-0.5" />
              <span>End-to-end encryption for sensitive notes</span>
            </li>
            <li className="flex items-start gap-2">
              <Icon icon="lucide:check" className="text-success mt-0.5" />
              <span>Auto-save functionality</span>
            </li>
            <li className="flex items-start gap-2">
              <Icon icon="lucide:check" className="text-success mt-0.5" />
              <span>Export and import notes</span>
            </li>
            <li className="flex items-start gap-2">
              <Icon icon="lucide:check" className="text-success mt-0.5" />
              <span>Search through your notes</span>
            </li>
            <li className="flex items-start gap-2">
              <Icon icon="lucide:check" className="text-success mt-0.5" />
              <span>Local storage for offline access</span>
            </li>
          </ul>
          
          <Divider className="my-4" />
          
          <p className="text-sm text-foreground-500">
            <strong>Note:</strong> All data is stored locally in your browser. For sensitive information, 
            always use the encryption feature and remember your encryption key.
          </p>
        </CardBody>
      </Card>
    </div>
  );
};