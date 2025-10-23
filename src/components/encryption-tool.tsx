import React from "react";
import { 
  Card, 
  CardBody, 
  Input, 
  Button, 
  Textarea, 
  Select, 
  SelectItem,
  Tooltip,
  Tabs,
  Tab,
  Spinner
} from "@heroui/react";
import { Icon } from "@iconify/react";
import CryptoJS from "crypto-js";

type EncryptionMethod = "aes" | "des" | "tripledes" | "rabbit" | "rc4";

export const EncryptionTool = () => {
  const [text, setText] = React.useState("");
  const [key, setKey] = React.useState("");
  const [result, setResult] = React.useState("");
  const [method, setMethod] = React.useState<EncryptionMethod>("aes");
  const [isLoading, setIsLoading] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [mode, setMode] = React.useState<"encrypt" | "decrypt">("encrypt");
  const [error, setError] = React.useState("");
  const [file, setFile] = React.useState<File | null>(null);
  const [fileResult, setFileResult] = React.useState<string | null>(null);
  const [fileProcessing, setFileProcessing] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleEncrypt = () => {
    if (!text) {
      setError("Please enter text to encrypt");
      return;
    }
    
    if (!key) {
      setError("Please enter an encryption key");
      return;
    }
    
    setError("");
    setIsLoading(true);
    
    // Simulate processing time for better UX
    setTimeout(() => {
      try {
        let encrypted = "";
        
        switch (method) {
          case "aes":
            encrypted = CryptoJS.AES.encrypt(text, key).toString();
            break;
          case "des":
            encrypted = CryptoJS.DES.encrypt(text, key).toString();
            break;
          case "tripledes":
            encrypted = CryptoJS.TripleDES.encrypt(text, key).toString();
            break;
          case "rabbit":
            encrypted = CryptoJS.Rabbit.encrypt(text, key).toString();
            break;
          case "rc4":
            encrypted = CryptoJS.RC4.encrypt(text, key).toString();
            break;
          default:
            encrypted = CryptoJS.AES.encrypt(text, key).toString();
        }
        
        setResult(encrypted);
        setIsLoading(false);
      } catch (err) {
        setError("Encryption failed. Please check your input.");
        setIsLoading(false);
      }
    }, 500);
  };

  const handleDecrypt = () => {
    if (!text) {
      setError("Please enter text to decrypt");
      return;
    }
    
    if (!key) {
      setError("Please enter the decryption key");
      return;
    }
    
    setError("");
    setIsLoading(true);
    
    // Simulate processing time for better UX
    setTimeout(() => {
      try {
        let decrypted = "";
        
        switch (method) {
          case "aes":
            decrypted = CryptoJS.AES.decrypt(text, key).toString(CryptoJS.enc.Utf8);
            break;
          case "des":
            decrypted = CryptoJS.DES.decrypt(text, key).toString(CryptoJS.enc.Utf8);
            break;
          case "tripledes":
            decrypted = CryptoJS.TripleDES.decrypt(text, key).toString(CryptoJS.enc.Utf8);
            break;
          case "rabbit":
            decrypted = CryptoJS.Rabbit.decrypt(text, key).toString(CryptoJS.enc.Utf8);
            break;
          case "rc4":
            decrypted = CryptoJS.RC4.decrypt(text, key).toString(CryptoJS.enc.Utf8);
            break;
          default:
            decrypted = CryptoJS.AES.decrypt(text, key).toString(CryptoJS.enc.Utf8);
        }
        
        if (!decrypted) {
          throw new Error("Decryption failed");
        }
        
        setResult(decrypted);
        setIsLoading(false);
      } catch (err) {
        setError("Decryption failed. Please check your input and key.");
        setIsLoading(false);
      }
    }, 500);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleProcess = () => {
    if (mode === "encrypt") {
      handleEncrypt();
    } else {
      handleDecrypt();
    }
  };

  const handleTabChange = (key: React.Key) => {
    setMode(key as "encrypt" | "decrypt");
    setResult("");
    setError("");
  };

  const generateRandomKey = () => {
    const randomBytes = new Uint8Array(16);
    window.crypto.getRandomValues(randomBytes);
    const randomKey = Array.from(randomBytes)
      .map(b => b.toString(16).padStart(2, "0"))
      .join("");
    setKey(randomKey);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleFileEncrypt = () => {
    if (!file || !key) {
      setError("Please select a file and enter an encryption key");
      return;
    }
    
    setFileProcessing(true);
    
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const fileContent = event.target?.result as string;
        let encrypted = "";
        
        switch (method) {
          case "aes":
            encrypted = CryptoJS.AES.encrypt(fileContent, key).toString();
            break;
          default:
            encrypted = CryptoJS.AES.encrypt(fileContent, key).toString();
        }
        
        setFileResult(encrypted);
        setFileProcessing(false);
      } catch (err) {
        setError("File encryption failed. Please check your input.");
        setFileProcessing(false);
      }
    };
    
    reader.readAsDataURL(file);
  };

  const handleFileDecrypt = () => {
    if (!file || !key) {
      setError("Please select a file and enter a decryption key");
      return;
    }
    
    setFileProcessing(true);
    
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const fileContent = event.target?.result as string;
        let decrypted = "";
        
        switch (method) {
          case "aes":
            decrypted = CryptoJS.AES.decrypt(fileContent, key).toString(CryptoJS.enc.Utf8);
            break;
          default:
            decrypted = CryptoJS.AES.decrypt(fileContent, key).toString(CryptoJS.enc.Utf8);
        }
        
        if (!decrypted) {
          throw new Error("Decryption failed");
        }
        
        setFileResult(decrypted);
        setFileProcessing(false);
      } catch (err) {
        setError("File decryption failed. Please check your input and key.");
        setFileProcessing(false);
      }
    };
    
    reader.readAsText(file);
  };

  const downloadEncryptedFile = () => {
    if (!fileResult) return;
    
    const element = document.createElement("a");
    const file = new Blob([fileResult], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = "encrypted_file.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-foreground">Encryption & Decryption</h1>
        <Button
          color="primary"
          variant="flat"
          startContent={<Icon icon="lucide:shield" />}
        >
          Security Settings
        </Button>
      </div>
      
      <div className="space-y-6">
        <Card>
          <CardBody>
            <h2 className="text-xl font-semibold mb-4">Text Encryption & Decryption</h2>
            
            <Tabs 
              aria-label="Encryption options" 
              selectedKey={mode}
              onSelectionChange={handleTabChange}
              color="primary"
              variant="underlined"
            >
              <Tab 
                key="encrypt" 
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:lock" />
                    <span>Encrypt</span>
                  </div>
                }
              >
                <div className="pt-4 space-y-4">
                  <Textarea
                    label="Text to Encrypt"
                    placeholder="Enter the text you want to encrypt"
                    value={text}
                    onValueChange={setText}
                    minRows={3}
                  />
                  
                  <div className="flex flex-col md:flex-row gap-4">
                    <Input
                      label="Encryption Key"
                      placeholder="Enter your secret key"
                      value={key}
                      onValueChange={setKey}
                      className="flex-1"
                      endContent={
                        <Tooltip content="Generate random key">
                          <Button
                            isIconOnly
                            variant="light"
                            onPress={generateRandomKey}
                          >
                            <Icon icon="lucide:key" />
                          </Button>
                        </Tooltip>
                      }
                    />
                    
                    <Select
                      label="Encryption Method"
                      placeholder="Select method"
                      selectedKeys={[method]}
                      className="md:w-1/3"
                      onSelectionChange={(keys) => setMethod(Array.from(keys)[0] as EncryptionMethod)}
                    >
                      <SelectItem key="aes">AES (Recommended)</SelectItem>
                      <SelectItem key="des">DES</SelectItem>
                      <SelectItem key="tripledes">Triple DES</SelectItem>
                      <SelectItem key="rabbit">Rabbit</SelectItem>
                      <SelectItem key="rc4">RC4</SelectItem>
                    </Select>
                  </div>
                  
                  {error && (
                    <div className="text-danger text-sm">{error}</div>
                  )}
                  
                  <div className="flex justify-end">
                    <Button
                      color="primary"
                      onPress={handleEncrypt}
                      isLoading={isLoading}
                      startContent={!isLoading && <Icon icon="lucide:lock" />}
                    >
                      Encrypt
                    </Button>
                  </div>
                  
                  {result && (
                    <div className="mt-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Encrypted Result:</span>
                        <Tooltip content={copied ? "Copied!" : "Copy to clipboard"}>
                          <Button
                            size="sm"
                            variant="light"
                            onPress={copyToClipboard}
                            startContent={<Icon icon={copied ? "lucide:check" : "lucide:copy"} />}
                          >
                            {copied ? "Copied" : "Copy"}
                          </Button>
                        </Tooltip>
                      </div>
                      <Textarea
                        value={result}
                        readOnly
                        minRows={3}
                        className="font-mono text-sm"
                      />
                    </div>
                  )}
                </div>
              </Tab>
              
              <Tab 
                key="decrypt" 
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:unlock" />
                    <span>Decrypt</span>
                  </div>
                }
              >
                <div className="pt-4 space-y-4">
                  <Textarea
                    label="Text to Decrypt"
                    placeholder="Enter the encrypted text"
                    value={text}
                    onValueChange={setText}
                    minRows={3}
                  />
                  
                  <div className="flex flex-col md:flex-row gap-4">
                    <Input
                      label="Decryption Key"
                      placeholder="Enter your secret key"
                      value={key}
                      onValueChange={setKey}
                      className="flex-1"
                    />
                    
                    <Select
                      label="Decryption Method"
                      placeholder="Select method"
                      selectedKeys={[method]}
                      className="md:w-1/3"
                      onSelectionChange={(keys) => setMethod(Array.from(keys)[0] as EncryptionMethod)}
                    >
                      <SelectItem key="aes">AES (Recommended)</SelectItem>
                      <SelectItem key="des">DES</SelectItem>
                      <SelectItem key="tripledes">Triple DES</SelectItem>
                      <SelectItem key="rabbit">Rabbit</SelectItem>
                      <SelectItem key="rc4">RC4</SelectItem>
                    </Select>
                  </div>
                  
                  {error && (
                    <div className="text-danger text-sm">{error}</div>
                  )}
                  
                  <div className="flex justify-end">
                    <Button
                      color="primary"
                      onPress={handleDecrypt}
                      isLoading={isLoading}
                      startContent={!isLoading && <Icon icon="lucide:unlock" />}
                    >
                      Decrypt
                    </Button>
                  </div>
                  
                  {result && (
                    <div className="mt-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Decrypted Result:</span>
                        <Tooltip content={copied ? "Copied!" : "Copy to clipboard"}>
                          <Button
                            size="sm"
                            variant="light"
                            onPress={copyToClipboard}
                            startContent={<Icon icon={copied ? "lucide:check" : "lucide:copy"} />}
                          >
                            {copied ? "Copied" : "Copy"}
                          </Button>
                        </Tooltip>
                      </div>
                      <Textarea
                        value={result}
                        readOnly
                        minRows={3}
                      />
                    </div>
                  )}
                </div>
              </Tab>
            </Tabs>
          </CardBody>
        </Card>
        
        {/* New File Encryption Card */}
        <Card>
          <CardBody>
            <h2 className="text-xl font-semibold mb-4">File Encryption & Decryption</h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-center border-2 border-dashed border-default-300 rounded-medium p-6">
                <div className="text-center">
                  {file ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-center">
                        <Icon icon="lucide:file" className="text-primary" width={32} height={32} />
                      </div>
                      <p className="text-sm font-medium">{file.name}</p>
                      <p className="text-xs text-foreground-500">{(file.size / 1024).toFixed(2)} KB</p>
                      <Button
                        size="sm"
                        variant="flat"
                        color="danger"
                        onPress={() => setFile(null)}
                        startContent={<Icon icon="lucide:x" />}
                      >
                        Remove File
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex items-center justify-center">
                        <Icon icon="lucide:upload" className="text-default-400" width={32} height={32} />
                      </div>
                      <p className="text-sm">Drag and drop a file here, or</p>
                      <Button
                        size="sm"
                        variant="flat"
                        color="primary"
                        onPress={() => fileInputRef.current?.click()}
                      >
                        Browse Files
                      </Button>
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row gap-4">
                <Input
                  label="Encryption/Decryption Key"
                  placeholder="Enter your secret key"
                  value={key}
                  onValueChange={setKey}
                  className="flex-1"
                  endContent={
                    <Tooltip content="Generate random key">
                      <Button
                        isIconOnly
                        variant="light"
                        onPress={generateRandomKey}
                      >
                        <Icon icon="lucide:key" />
                      </Button>
                    </Tooltip>
                  }
                />
                
                <Select
                  label="Encryption Method"
                  placeholder="Select method"
                  selectedKeys={[method]}
                  className="md:w-1/3"
                  onSelectionChange={(keys) => setMethod(Array.from(keys)[0] as EncryptionMethod)}
                >
                  <SelectItem key="aes">AES (Recommended)</SelectItem>
                  <SelectItem key="des">DES</SelectItem>
                  <SelectItem key="tripledes">Triple DES</SelectItem>
                </Select>
              </div>
              
              {error && (
                <div className="text-danger text-sm">{error}</div>
              )}
              
              <div className="flex justify-end gap-2">
                <Button
                  color="primary"
                  variant="flat"
                  onPress={handleFileDecrypt}
                  isLoading={fileProcessing}
                  startContent={!fileProcessing && <Icon icon="lucide:unlock" />}
                >
                  Decrypt File
                </Button>
                
                <Button
                  color="primary"
                  onPress={handleFileEncrypt}
                  isLoading={fileProcessing}
                  startContent={!fileProcessing && <Icon icon="lucide:lock" />}
                >
                  Encrypt File
                </Button>
              </div>
              
              {fileResult && (
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">File processed successfully</span>
                    <Button
                      size="sm"
                      variant="flat"
                      color="primary"
                      onPress={downloadEncryptedFile}
                      startContent={<Icon icon="lucide:download" />}
                    >
                      Download Result
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </CardBody>
        </Card>
        
        <Card>
          <CardBody>
            <h3 className="text-lg font-medium mb-3">About Encryption</h3>
            <p className="text-sm text-foreground-600 mb-4">
              Encryption transforms readable data into a coded format that can only be decoded with the correct key. 
              This tool uses client-side encryption, meaning your data never leaves your browser.
            </p>
            
            <h4 className="text-md font-medium mb-2">Encryption Methods:</h4>
            <ul className="space-y-2 text-sm text-foreground-600">
              <li className="flex items-start gap-2">
                <span className="font-medium">AES:</span>
                <span>Advanced Encryption Standard, very secure and widely used.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-medium">DES/Triple DES:</span>
                <span>Data Encryption Standard, older but still used in legacy systems.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-medium">Rabbit/RC4:</span>
                <span>Stream ciphers, faster but potentially less secure for some applications.</span>
              </li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};