import React from "react";
import { 
  Card, 
  CardBody, 
  Input, 
  Button, 
  Select, 
  SelectItem,
  Progress,
  Textarea,
  Tooltip,
  Divider,
  Chip
} from "@heroui/react";
import { Icon } from "@iconify/react";
import CryptoJS from "crypto-js";
import { motion } from "framer-motion";
import { Slider } from "@heroui/react";

type HashAlgorithm = "md5" | "sha1" | "sha256";

// Common password list (abbreviated for demo purposes)
const COMMON_PASSWORDS = [
  "123456", "password", "12345678", "qwerty", "123456789", "12345", "1234", 
  "111111", "1234567", "dragon", "123123", "baseball", "abc123", "football", 
  "monkey", "letmein", "shadow", "master", "666666", "qwertyuiop", "123321", 
  "mustang", "1234567890", "michael", "654321", "superman", "1qaz2wsx", "7777777", 
  "welcome", "admin", "password1", "123qwe", "sunshine", "princess", "adobe123", 
  "bailey", "access", "flower", "555555", "passw0rd", "lovely", "password123", 
  "jesus", "hello", "charlie", "888888", "hottie", "freedom", "aa123456", "ninja", 
  "azerty", "solo", "loveme", "whatever", "donald", "trustno1", "batman", "zaq1zaq1", 
  "Football", "000000", "starwars", "123123123", "121212", "iloveyou", "monkey123"
];

export const HashCracker = () => {
  const [hash, setHash] = React.useState("");
  const [algorithm, setAlgorithm] = React.useState<HashAlgorithm>("md5");
  const [customWordlist, setCustomWordlist] = React.useState("");
  const [isRunning, setIsRunning] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [result, setResult] = React.useState<string | null>(null);
  const [elapsedTime, setElapsedTime] = React.useState(0);
  const [attemptsCount, setAttemptsCount] = React.useState(0);
  const [useCommonPasswords, setUseCommonPasswords] = React.useState(true);
  const [useCustomWordlist, setUseCustomWordlist] = React.useState(false);
  const [error, setError] = React.useState("");
  const [advancedOptions, setAdvancedOptions] = React.useState(false);
  const [bruteForceMode, setBruteForceMode] = React.useState(false);
  const [charSet, setCharSet] = React.useState("abcdefghijklmnopqrstuvwxyz0123456789");
  const [minLength, setMinLength] = React.useState(3);
  const [maxLength, setMaxLength] = React.useState(6);

  // Worker reference
  const workerRef = React.useRef<number | null>(null);
  const startTimeRef = React.useRef<number>(0);

  const stopCracking = () => {
    if (workerRef.current !== null) {
      clearInterval(workerRef.current);
      workerRef.current = null;
    }
    setIsRunning(false);
  };

  const generateHash = (text: string, algorithm: HashAlgorithm): string => {
    switch (algorithm) {
      case "md5":
        return CryptoJS.MD5(text).toString();
      case "sha1":
        return CryptoJS.SHA1(text).toString();
      case "sha256":
        return CryptoJS.SHA256(text).toString();
      default:
        return CryptoJS.MD5(text).toString();
    }
  };

  const startCracking = () => {
    if (!hash) {
      setError("Please enter a hash to crack");
      return;
    }
    
    if (!useCommonPasswords && !useCustomWordlist) {
      setError("Please select at least one wordlist option");
      return;
    }
    
    if (useCustomWordlist && !customWordlist.trim()) {
      setError("Please enter words for your custom wordlist");
      return;
    }
    
    setError("");
    setResult(null);
    setProgress(0);
    setAttemptsCount(0);
    setElapsedTime(0);
    setIsRunning(true);
    startTimeRef.current = Date.now();
    
    // Prepare wordlist
    let wordlist: string[] = [];
    
    if (useCommonPasswords) {
      wordlist = [...wordlist, ...COMMON_PASSWORDS];
    }
    
    if (useCustomWordlist && customWordlist.trim()) {
      const customWords = customWordlist
        .split(/[\n,\s]+/)
        .filter(word => word.trim().length > 0)
        .map(word => word.trim());
      
      wordlist = [...wordlist, ...customWords];
    }
    
    // Remove duplicates
    wordlist = [...new Set(wordlist)];
    
    let currentIndex = 0;
    const totalWords = wordlist.length;
    
    // Start the cracking process
    workerRef.current = window.setInterval(() => {
      const batchSize = 5; // Process 5 words at a time
      let found = false;
      
      for (let i = 0; i < batchSize && currentIndex < totalWords; i++) {
        const word = wordlist[currentIndex];
        const wordHash = generateHash(word, algorithm);
        
        setAttemptsCount(prev => prev + 1);
        
        if (wordHash.toLowerCase() === hash.toLowerCase()) {
          setResult(word);
          setProgress(100);
          stopCracking();
          found = true;
          break;
        }
        
        currentIndex++;
      }
      
      if (!found) {
        const newProgress = Math.min(100, Math.round((currentIndex / totalWords) * 100));
        setProgress(newProgress);
        setElapsedTime(Math.round((Date.now() - startTimeRef.current) / 1000));
        
        if (currentIndex >= totalWords) {
          stopCracking();
        }
      }
    }, 10);
  };

  React.useEffect(() => {
    return () => {
      if (workerRef.current !== null) {
        clearInterval(workerRef.current);
      }
    };
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-foreground">Hash Cracker</h1>
        <Chip color="warning" variant="flat">Educational Use Only</Chip>
      </div>
      
      <div className="space-y-6">
        <Card>
          <CardBody>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Dictionary Attack</h2>
              <Button
                variant="light"
                onPress={() => setAdvancedOptions(!advancedOptions)}
                endContent={
                  <Icon icon={advancedOptions ? "lucide:chevron-up" : "lucide:chevron-down"} />
                }
              >
                {advancedOptions ? "Hide" : "Show"} Advanced Options
              </Button>
            </div>
            
            <div className="space-y-4">
              <Input
                label="Hash to Crack"
                placeholder="Enter the hash value"
                value={hash}
                onValueChange={setHash}
              />
              
              <div className="flex flex-col md:flex-row gap-4">
                <Select
                  label="Hash Algorithm"
                  placeholder="Select algorithm"
                  selectedKeys={[algorithm]}
                  className="md:w-1/3"
                  onSelectionChange={(keys) => setAlgorithm(Array.from(keys)[0] as HashAlgorithm)}
                >
                  <SelectItem key="md5">MD5</SelectItem>
                  <SelectItem key="sha1">SHA-1</SelectItem>
                  <SelectItem key="sha256">SHA-256</SelectItem>
                </Select>
                
                <div className="flex gap-2 md:ml-auto">
                  <Button
                    color="danger"
                    variant="flat"
                    onPress={stopCracking}
                    isDisabled={!isRunning}
                    startContent={<Icon icon="lucide:square" />}
                  >
                    Stop
                  </Button>
                  
                  <Button
                    color="primary"
                    onPress={startCracking}
                    isDisabled={isRunning}
                    startContent={<Icon icon="lucide:play" />}
                  >
                    Start Cracking
                  </Button>
                </div>
              </div>
              
              {advancedOptions && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4 pt-2"
                >
                  <div className="p-4 bg-content2 rounded-medium">
                    <div className="flex items-center gap-2 mb-4">
                      <input 
                        type="checkbox" 
                        id="bruteForceMode" 
                        checked={bruteForceMode} 
                        onChange={(e) => setBruteForceMode(e.target.checked)}
                        className="rounded text-primary focus:ring-primary"
                      />
                      <label htmlFor="bruteForceMode" className="text-sm font-medium">
                        Enable Brute Force Mode
                      </label>
                    </div>
                    
                    {bruteForceMode && (
                      <div className="space-y-4">
                        <Textarea
                          label="Character Set"
                          placeholder="Characters to use for brute force"
                          value={charSet}
                          onValueChange={setCharSet}
                          minRows={2}
                        />
                        
                        <div className="flex flex-col md:flex-row gap-4">
                          <div className="flex-1">
                            <p className="text-sm mb-1">Minimum Length: {minLength}</p>
                            <Slider 
                              size="sm"
                              step={1}
                              minValue={1}
                              maxValue={8}
                              value={minLength}
                              onChange={setMinLength}
                              color="primary"
                            />
                          </div>
                          
                          <div className="flex-1">
                            <p className="text-sm mb-1">Maximum Length: {maxLength}</p>
                            <Slider 
                              size="sm"
                              step={1}
                              minValue={minLength}
                              maxValue={10}
                              value={maxLength}
                              onChange={setMaxLength}
                              color="primary"
                            />
                          </div>
                        </div>
                        
                        <div className="bg-warning-100 dark:bg-warning-900/20 text-warning-700 dark:text-warning-400 p-3 rounded-medium text-sm">
                          <div className="flex items-start gap-2">
                            <Icon icon="lucide:alert-triangle" className="mt-0.5" />
                            <div>
                              <p className="font-medium">Warning: Performance Impact</p>
                              <p className="text-xs mt-1">
                                Brute force attacks can be extremely resource-intensive. 
                                Larger character sets and longer lengths will significantly increase processing time.
                                This is a client-side tool with limited capabilities.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
              
              <Divider className="my-2" />
              
              <div className="flex flex-col md:flex-row gap-4">
                <div className="md:w-1/2 space-y-2">
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      id="commonPasswords" 
                      checked={useCommonPasswords} 
                      onChange={(e) => setUseCommonPasswords(e.target.checked)}
                      className="rounded text-primary focus:ring-primary"
                    />
                    <label htmlFor="commonPasswords" className="text-sm">
                      Use common passwords list ({COMMON_PASSWORDS.length} words)
                    </label>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox" 
                      id="customWordlist" 
                      checked={useCustomWordlist} 
                      onChange={(e) => setUseCustomWordlist(e.target.checked)}
                      className="rounded text-primary focus:ring-primary"
                    />
                    <label htmlFor="customWordlist" className="text-sm">
                      Use custom wordlist
                    </label>
                  </div>
                </div>
                
                <div className="md:w-1/2">
                  <Textarea
                    label="Custom Wordlist"
                    placeholder="Enter words separated by spaces, commas, or new lines"
                    value={customWordlist}
                    onValueChange={setCustomWordlist}
                    isDisabled={!useCustomWordlist}
                    minRows={3}
                  />
                </div>
              </div>
              
              {error && (
                <div className="text-danger text-sm">{error}</div>
              )}
              
              {isRunning && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress: {progress}%</span>
                    <span>Time: {elapsedTime}s</span>
                  </div>
                  <Progress
                    value={progress}
                    color="primary"
                    aria-label="Cracking progress"
                    className="h-2"
                  />
                  <div className="text-xs text-foreground-500">
                    Attempts: {attemptsCount.toLocaleString()}
                  </div>
                </div>
              )}
              
              {result !== null && (
                <div className="mt-4 p-4 bg-success-100 border border-success-200 rounded-medium">
                  <div className="flex items-center gap-2 text-success-600 font-medium mb-2">
                    <Icon icon="lucide:check-circle" />
                    <span>Match Found!</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-sm">Original Text: <span className="font-medium">{result}</span></div>
                      <div className="text-xs text-foreground-500">
                        Found in {elapsedTime} seconds after {attemptsCount.toLocaleString()} attempts
                      </div>
                    </div>
                    <Tooltip content="Copy result">
                      <Button
                        size="sm"
                        isIconOnly
                        variant="flat"
                        color="success"
                        onPress={() => navigator.clipboard.writeText(result)}
                      >
                        <Icon icon="lucide:copy" />
                      </Button>
                    </Tooltip>
                  </div>
                </div>
              )}
              
              {progress === 100 && result === null && (
                <div className="mt-4 p-4 bg-danger-100 border border-danger-200 rounded-medium">
                  <div className="flex items-center gap-2 text-danger-600 font-medium">
                    <Icon icon="lucide:x-circle" />
                    <span>No Match Found</span>
                  </div>
                  <p className="text-sm text-danger-600 mt-1">
                    The hash could not be cracked with the current wordlist. Try adding more words or using a different approach.
                  </p>
                </div>
              )}
            </div>
          </CardBody>
        </Card>
        
        <Card>
          <CardBody>
            <h3 className="text-lg font-medium mb-3">About Hash Cracking</h3>
            <p className="text-sm text-foreground-600 mb-4">
              This tool demonstrates basic hash cracking techniques for educational purposes. It uses a dictionary-based approach to find the original text that produced a given hash.
            </p>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-md font-medium mb-2">Limitations:</h4>
                <ul className="space-y-1 text-sm text-foreground-600">
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:info" className="text-primary mt-0.5" />
                    <span>This is a client-side tool with limited processing power</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:info" className="text-primary mt-0.5" />
                    <span>Only works with simple passwords found in the wordlist</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:info" className="text-primary mt-0.5" />
                    <span>Complex or salted hashes cannot be cracked with this tool</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-md font-medium mb-2">Security Best Practices:</h4>
                <ul className="space-y-1 text-sm text-foreground-600">
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:shield" className="text-success mt-0.5" />
                    <span>Always use strong, unique passwords</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:shield" className="text-success mt-0.5" />
                    <span>Modern password storage should use salted hashes with strong algorithms (bcrypt, Argon2)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:shield" className="text-success mt-0.5" />
                    <span>MD5 and SHA-1 are considered weak for password storage</span>
                  </li>
                </ul>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};