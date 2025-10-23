import React from "react";
import { 
  Card, 
  CardBody, 
  Input, 
  Button, 
  Slider, 
  Checkbox, 
  CheckboxGroup,
  Tooltip,
  Divider,
  Tabs,
  Tab,
  Select,
  SelectItem
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

export const PasswordGenerator = () => {
  const [password, setPassword] = React.useState("");
  const [length, setLength] = React.useState(16);
  const [options, setOptions] = React.useState(["uppercase", "lowercase", "numbers", "symbols"]);
  const [copied, setCopied] = React.useState(false);
  const [passwordStrength, setPasswordStrength] = React.useState(0);
  const [passwordType, setPasswordType] = React.useState<"random" | "memorable" | "pin">("random");
  const [wordCount, setWordCount] = React.useState(3);
  const [separator, setSeparator] = React.useState("-");
  const [pinLength, setPinLength] = React.useState(6);
  const [passwordHistory, setPasswordHistory] = React.useState<string[]>([]);

  // Generate password on component mount and when options change
  React.useEffect(() => {
    generatePassword();
  }, [length, options]);

  // Calculate password strength
  React.useEffect(() => {
    if (!password) {
      setPasswordStrength(0);
      return;
    }
    
    let strength = 0;
    
    // Length check
    if (password.length >= 8) strength += 1;
    if (password.length >= 12) strength += 1;
    if (password.length >= 16) strength += 1;
    
    // Character variety check
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    
    // Normalize to 0-100
    setPasswordStrength(Math.min(100, Math.round((strength / 7) * 100)));
  }, [password]);

  const generatePassword = () => {
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";
    
    let chars = "";
    if (options.includes("uppercase")) chars += uppercase;
    if (options.includes("lowercase")) chars += lowercase;
    if (options.includes("numbers")) chars += numbers;
    if (options.includes("symbols")) chars += symbols;
    
    // Default to lowercase if nothing selected
    if (chars === "") chars = lowercase;
    
    let generatedPassword = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      generatedPassword += chars[randomIndex];
    }
    
    setPassword(generatedPassword);
  };

  const generateMemorablePassword = () => {
    // Simple word list for memorable passwords
    const words = [
      "apple", "banana", "orange", "grape", "lemon", "cherry", "peach", "plum",
      "melon", "kiwi", "mango", "pear", "berry", "lime", "coconut", "fig",
      "house", "table", "chair", "window", "door", "floor", "wall", "roof",
      "book", "page", "story", "novel", "paper", "pencil", "pen", "note",
      "river", "ocean", "lake", "stream", "pond", "beach", "shore", "wave",
      "cloud", "rain", "snow", "wind", "storm", "sunny", "foggy", "clear"
    ];
    
    let result = [];
    for (let i = 0; i < wordCount; i++) {
      const randomIndex = Math.floor(Math.random() * words.length);
      let word = words[randomIndex];
      
      // Capitalize first letter if option is selected
      if (options.includes("uppercase")) {
        word = word.charAt(0).toUpperCase() + word.slice(1);
      }
      
      result.push(word);
    }
    
    // Add numbers if option is selected
    if (options.includes("numbers")) {
      result.push(Math.floor(Math.random() * 100).toString());
    }
    
    // Add symbols if option is selected
    if (options.includes("symbols")) {
      const symbols = "!@#$%^&*";
      result.push(symbols[Math.floor(Math.random() * symbols.length)]);
    }
    
    setPassword(result.join(separator));
  };
  
  const generatePinCode = () => {
    let pin = "";
    for (let i = 0; i < pinLength; i++) {
      pin += Math.floor(Math.random() * 10).toString();
    }
    setPassword(pin);
  };
  
  const handleGeneratePassword = () => {
    switch (passwordType) {
      case "random":
        generatePassword();
        break;
      case "memorable":
        generateMemorablePassword();
        break;
      case "pin":
        generatePinCode();
        break;
      default:
        generatePassword();
    }
    
    // Add to history
    setPasswordHistory(prev => {
      const newHistory = [password, ...prev];
      // Keep only last 10 passwords
      return newHistory.slice(0, 10);
    });
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-foreground">Password Generator</h1>
        <Button
          color="primary"
          variant="flat"
          startContent={<Icon icon="lucide:save" />}
        >
          Save Settings
        </Button>
      </div>
      
      <div className="space-y-6">
        <Card>
          <CardBody>
            <Tabs aria-label="Password types">
              <Tab 
                key="random" 
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:shuffle" />
                    <span>Random</span>
                  </div>
                }
                onSelect={() => setPasswordType("random")}
              >
                <div className="pt-4 space-y-6">
                  <div className="relative">
                    <Input
                      label="Generated Password"
                      value={password}
                      readOnly
                      endContent={
                        <div className="flex items-center">
                          <Tooltip content={copied ? "Copied!" : "Copy to clipboard"}>
                            <Button
                              isIconOnly
                              variant="light"
                              onPress={copyToClipboard}
                              className="mr-1"
                            >
                              <Icon 
                                icon={copied ? "lucide:check" : "lucide:copy"} 
                                className={copied ? "text-success" : ""}
                              />
                            </Button>
                          </Tooltip>
                          <Tooltip content="Generate new password">
                            <Button
                              isIconOnly
                              variant="light"
                              onPress={generatePassword}
                            >
                              <Icon icon="lucide:refresh-cw" />
                            </Button>
                          </Tooltip>
                        </div>
                      }
                    />
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm">Password Length: {length}</span>
                      <span className="text-sm">Strength: 
                      <span className={"ml-1 font-medium " + (passwordStrength < 30 ? "text-danger" : passwordStrength < 70 ? "text-warning" : "text-success")}>
                        {passwordStrength < 30 ? "Weak" : passwordStrength < 70 ? "Medium" : "Strong"}
                      </span>
                      </span>
                    </div>
                    <Slider 
                      size="sm"
                      step={1}
                      minValue={8}
                      maxValue={32}
                      value={length}
                      onChange={(value) => setLength(typeof value === 'number' ? value : value[0])}
                      color={passwordStrength < 30 ? "danger" : passwordStrength < 70 ? "warning" : "success"}
                      className="max-w-full"
                      marks={[
                        { value: 8, label: "8" },
                        { value: 16, label: "16" },
                        { value: 24, label: "24" },
                        { value: 32, label: "32" },
                      ]}
                    />
                    <div className="h-2 mt-2 rounded-full bg-default-100 overflow-hidden">
                      <motion.div
                        className={"h-full " + (passwordStrength < 30 ? "bg-danger" : passwordStrength < 70 ? "bg-warning" : "bg-success")}
                        initial={{ width: 0 }}
                        animate={{ width: passwordStrength + "%" }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm mb-2">Character Types:</p>
                    <CheckboxGroup
                      orientation="horizontal"
                      value={options}
                      onValueChange={setOptions}
                    >
                      <Checkbox value="uppercase">ABC</Checkbox>
                      <Checkbox value="lowercase">abc</Checkbox>
                      <Checkbox value="numbers">123</Checkbox>
                      <Checkbox value="symbols">!@#</Checkbox>
                    </CheckboxGroup>
                  </div>
                </div>
              </Tab>
              
              <Tab 
                key="memorable" 
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:book" />
                    <span>Memorable</span>
                  </div>
                }
                onSelect={() => setPasswordType("memorable")}
              >
                <div className="pt-4 space-y-6">
                  <div className="relative">
                    <Input
                      label="Generated Memorable Password"
                      value={password}
                      readOnly
                      endContent={
                        <div className="flex items-center">
                          <Tooltip content={copied ? "Copied!" : "Copy to clipboard"}>
                            <Button
                              isIconOnly
                              variant="light"
                              onPress={copyToClipboard}
                              className="mr-1"
                            >
                              <Icon 
                                icon={copied ? "lucide:check" : "lucide:copy"} 
                                className={copied ? "text-success" : ""}
                              />
                            </Button>
                          </Tooltip>
                          <Tooltip content="Generate new password">
                            <Button
                              isIconOnly
                              variant="light"
                              onPress={generateMemorablePassword}
                            >
                              <Icon icon="lucide:refresh-cw" />
                            </Button>
                          </Tooltip>
                        </div>
                      }
                    />
                  </div>
                  
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                      <p className="text-sm mb-2">Number of Words: {wordCount}</p>
                      <Slider 
                        size="sm"
                        step={1}
                        minValue={2}
                        maxValue={6}
                        value={wordCount}
                        onChange={(value) => setWordCount(typeof value === 'number' ? value : value[0])}
                        color="primary"
                      />
                    </div>
                    
                    <div className="md:w-1/3">
                      <Select
                        label="Word Separator"
                        selectedKeys={[separator]}
                        onSelectionChange={(keys) => setSeparator(Array.from(keys)[0] as string)}
                      >
                        <SelectItem key="-">Hyphen (-)</SelectItem>
                        <SelectItem key=".">Period (.)</SelectItem>
                        <SelectItem key="_">Underscore (_)</SelectItem>
                        <SelectItem key="">None</SelectItem>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm mb-2">Options:</p>
                    <CheckboxGroup
                      orientation="horizontal"
                      value={options}
                      onValueChange={setOptions}
                    >
                      <Checkbox value="uppercase">Capitalize Words</Checkbox>
                      <Checkbox value="numbers">Add Numbers</Checkbox>
                      <Checkbox value="symbols">Add Symbols</Checkbox>
                    </CheckboxGroup>
                  </div>
                </div>
              </Tab>
              
              <Tab 
                key="pin" 
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:hash" />
                    <span>PIN Code</span>
                  </div>
                }
                onSelect={() => setPasswordType("pin")}
              >
                <div className="pt-4 space-y-6">
                  <div className="relative">
                    <Input
                      label="Generated PIN"
                      value={password}
                      readOnly
                      endContent={
                        <div className="flex items-center">
                          <Tooltip content={copied ? "Copied!" : "Copy to clipboard"}>
                            <Button
                              isIconOnly
                              variant="light"
                              onPress={copyToClipboard}
                              className="mr-1"
                            >
                              <Icon 
                                icon={copied ? "lucide:check" : "lucide:copy"} 
                                className={copied ? "text-success" : ""}
                              />
                            </Button>
                          </Tooltip>
                          <Tooltip content="Generate new PIN">
                            <Button
                              isIconOnly
                              variant="light"
                              onPress={generatePinCode}
                            >
                              <Icon icon="lucide:refresh-cw" />
                            </Button>
                          </Tooltip>
                        </div>
                      }
                    />
                  </div>
                  
                  <div>
                    <p className="text-sm mb-2">PIN Length: {pinLength}</p>
                    <Slider 
                      size="sm"
                      step={1}
                      minValue={4}
                      maxValue={12}
                      value={pinLength}
                      onChange={(value) => setPinLength(typeof value === 'number' ? value : value[0])}
                      color="primary"
                      marks={[
                        { value: 4, label: "4" },
                        { value: 6, label: "6" },
                        { value: 8, label: "8" },
                        { value: 12, label: "12" },
                      ]}
                    />
                  </div>
                </div>
              </Tab>
            </Tabs>
            
            <div className="flex justify-center mt-6">
              <Button
                color="primary"
                size="lg"
                onPress={handleGeneratePassword}
                startContent={<Icon icon="lucide:key" />}
              >
                Generate Password
              </Button>
            </div>
          </CardBody>
        </Card>
        
        {/* Password History Card */}
        {passwordHistory.length > 0 && (
          <Card>
            <CardBody>
              <h3 className="text-lg font-medium mb-3">Recently Generated Passwords</h3>
              <div className="space-y-2">
                {passwordHistory.map((pass, index) => (
                  <div key={index} className="flex justify-between items-center p-2 bg-content2 rounded-medium">
                    <span className="font-mono text-sm">{pass}</span>
                    <Button
                      isIconOnly
                      size="sm"
                      variant="light"
                      onPress={() => {
                        navigator.clipboard.writeText(pass);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      }}
                    >
                      <Icon icon="lucide:copy" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        )}
        
        <Card>
          <CardBody>
            <h3 className="text-lg font-medium mb-3">Password Tips</h3>
            <Divider className="mb-3" />
            <ul className="space-y-2 text-sm text-foreground-600">
              <li className="flex items-start gap-2">
                <Icon icon="lucide:check" className="text-success mt-0.5" />
                <span>Use a minimum of 12 characters, ideally 16+</span>
              </li>
              <li className="flex items-start gap-2">
                <Icon icon="lucide:check" className="text-success mt-0.5" />
                <span>Include a mix of uppercase, lowercase, numbers, and symbols</span>
              </li>
              <li className="flex items-start gap-2">
                <Icon icon="lucide:check" className="text-success mt-0.5" />
                <span>Avoid common words, patterns, or personal information</span>
              </li>
              <li className="flex items-start gap-2">
                <Icon icon="lucide:check" className="text-success mt-0.5" />
                <span>Use different passwords for different accounts</span>
              </li>
              <li className="flex items-start gap-2">
                <Icon icon="lucide:check" className="text-success mt-0.5" />
                <span>Consider using a password manager to store your passwords securely</span>
              </li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};