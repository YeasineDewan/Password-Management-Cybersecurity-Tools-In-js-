import React from "react";
import { 
  Card, 
  CardBody, 
  Button, 
  Tabs, 
  Tab,
  Input,
  Textarea,
  Select,
  SelectItem,
  Divider,
  Accordion,
  AccordionItem,
  Progress
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import CryptoJS from "crypto-js";

export const EncryptionLearning = () => {
  const [activeModule, setActiveModule] = React.useState("basics");
  const [completedModules, setCompletedModules] = React.useState<string[]>([]);
  const [progress, setProgress] = React.useState(0);
  
  // Interactive demo states
  const [plaintext, setPlaintext] = React.useState("Hello, world!");
  const [key, setKey] = React.useState("mysecretkey");
  const [encryptionMethod, setEncryptionMethod] = React.useState("aes");
  const [ciphertext, setCiphertext] = React.useState("");
  const [decryptedText, setDecryptedText] = React.useState("");
  
  // Calculate progress
  React.useEffect(() => {
    const totalModules = 5; // Update this if you add more modules
    const completedCount = completedModules.length;
    setProgress(Math.round((completedCount / totalModules) * 100));
  }, [completedModules]);
  
  const markModuleComplete = (moduleId: string) => {
    if (!completedModules.includes(moduleId)) {
      setCompletedModules([...completedModules, moduleId]);
    }
  };
  
  const encryptText = () => {
    try {
      let encrypted = "";
      
      switch (encryptionMethod) {
        case "aes":
          encrypted = CryptoJS.AES.encrypt(plaintext, key).toString();
          break;
        case "des":
          encrypted = CryptoJS.DES.encrypt(plaintext, key).toString();
          break;
        case "tripledes":
          encrypted = CryptoJS.TripleDES.encrypt(plaintext, key).toString();
          break;
        case "rabbit":
          encrypted = CryptoJS.Rabbit.encrypt(plaintext, key).toString();
          break;
        case "rc4":
          encrypted = CryptoJS.RC4.encrypt(plaintext, key).toString();
          break;
        default:
          encrypted = CryptoJS.AES.encrypt(plaintext, key).toString();
      }
      
      setCiphertext(encrypted);
      setDecryptedText("");
    } catch (error) {
      console.error("Encryption error:", error);
    }
  };
  
  const decryptText = () => {
    if (!ciphertext) return;
    
    try {
      let decrypted = "";
      
      switch (encryptionMethod) {
        case "aes":
          decrypted = CryptoJS.AES.decrypt(ciphertext, key).toString(CryptoJS.enc.Utf8);
          break;
        case "des":
          decrypted = CryptoJS.DES.decrypt(ciphertext, key).toString(CryptoJS.enc.Utf8);
          break;
        case "tripledes":
          decrypted = CryptoJS.TripleDES.decrypt(ciphertext, key).toString(CryptoJS.enc.Utf8);
          break;
        case "rabbit":
          decrypted = CryptoJS.Rabbit.decrypt(ciphertext, key).toString(CryptoJS.enc.Utf8);
          break;
        case "rc4":
          decrypted = CryptoJS.RC4.decrypt(ciphertext, key).toString(CryptoJS.enc.Utf8);
          break;
        default:
          decrypted = CryptoJS.AES.decrypt(ciphertext, key).toString(CryptoJS.enc.Utf8);
      }
      
      setDecryptedText(decrypted);
    } catch (error) {
      console.error("Decryption error:", error);
      setDecryptedText("Decryption failed. Check your key and method.");
    }
  };
  
  const renderModuleContent = () => {
    switch (activeModule) {
      case "basics":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Introduction to Encryption</h3>
              <p className="text-sm text-foreground-600">
                Encryption is the process of converting information into a code to prevent unauthorized access. 
                It's a fundamental component of modern cybersecurity, protecting sensitive data from interception and theft.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="text-md font-medium">Key Concepts</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:check" className="text-primary-500 mt-0.5" />
                    <div>
                      <span className="font-medium">Plaintext</span>: The original, readable data before encryption.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:check" className="text-primary-500 mt-0.5" />
                    <div>
                      <span className="font-medium">Ciphertext</span>: The encrypted, unreadable data after encryption.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:check" className="text-primary-500 mt-0.5" />
                    <div>
                      <span className="font-medium">Encryption Key</span>: The secret used to encrypt and decrypt data.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:check" className="text-primary-500 mt-0.5" />
                    <div>
                      <span className="font-medium">Algorithm</span>: The mathematical process used for encryption and decryption.
                    </div>
                  </li>
                </ul>
              </div>
              
              <div>
                <div className="bg-content2 p-4 rounded-medium h-full">
                  <h4 className="text-md font-medium mb-3">Encryption Process</h4>
                  <div className="flex flex-col items-center">
                    <div className="p-3 bg-primary-100 dark:bg-primary-900/20 rounded-medium w-full text-center mb-2">
                      <span className="text-sm">Plaintext</span>
                    </div>
                    <Icon icon="lucide:arrow-down" className="my-1" />
                    <div className="p-2 bg-warning-100 dark:bg-warning-900/20 rounded-medium w-full text-center mb-2 flex items-center justify-center gap-2">
                      <Icon icon="lucide:key" size={16} />
                      <span className="text-sm">Encryption Algorithm + Key</span>
                    </div>
                    <Icon icon="lucide:arrow-down" className="my-1" />
                    <div className="p-3 bg-success-100 dark:bg-success-900/20 rounded-medium w-full text-center">
                      <span className="text-sm">Ciphertext</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end">
              <Button 
                color="primary"
                onPress={() => {
                  markModuleComplete("basics");
                  setActiveModule("symmetric");
                }}
                endContent={<Icon icon="lucide:arrow-right" />}
              >
                Next: Symmetric Encryption
              </Button>
            </div>
          </div>
        );
        
      case "symmetric":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Symmetric Encryption</h3>
              <p className="text-sm text-foreground-600">
                Symmetric encryption uses the same key for both encryption and decryption. 
                It's fast and efficient, but requires secure key exchange between parties.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-md font-medium mb-3">Common Algorithms</h4>
                <Accordion variant="splitted">
                  <AccordionItem
                    key="aes"
                    aria-label="AES (Advanced Encryption Standard)"
                    title="AES (Advanced Encryption Standard)"
                    subtitle="Industry standard symmetric encryption"
                  >
                    <div className="px-2 py-2 text-sm text-foreground-600">
                      <p>
                        AES is the most widely used symmetric encryption algorithm, adopted by the U.S. government and recommended worldwide.
                      </p>
                      <ul className="mt-2 space-y-1">
                        <li>• Key sizes: 128, 192, or 256 bits</li>
                        <li>• Block size: 128 bits</li>
                        <li>• Highly secure when implemented correctly</li>
                        <li>• Used in Wi-Fi security, file encryption, and secure communications</li>
                      </ul>
                    </div>
                  </AccordionItem>
                  <AccordionItem
                    key="des"
                    aria-label="DES (Data Encryption Standard)"
                    title="DES (Data Encryption Standard)"
                    subtitle="Legacy algorithm (considered insecure)"
                  >
                    <div className="px-2 py-2 text-sm text-foreground-600">
                      <p>
                        DES was developed in the 1970s and is now considered insecure due to its small key size.
                      </p>
                      <ul className="mt-2 space-y-1">
                        <li>• Key size: 56 bits (too small by modern standards)</li>
                        <li>• Block size: 64 bits</li>
                        <li>• Vulnerable to brute force attacks</li>
                        <li>• Replaced by Triple DES and later AES</li>
                      </ul>
                    </div>
                  </AccordionItem>
                  <AccordionItem
                    key="3des"
                    aria-label="Triple DES"
                    title="Triple DES"
                    subtitle="Enhanced version of DES"
                  >
                    <div className="px-2 py-2 text-sm text-foreground-600">
                      <p>
                        Triple DES applies the DES algorithm three times to each data block, increasing security.
                      </p>
                      <ul className="mt-2 space-y-1">
                        <li>• Effective key size: 112 or 168 bits</li>
                        <li>• Slower than AES</li>
                        <li>• Still used in some legacy systems</li>
                        <li>• Being phased out in favor of AES</li>
                      </ul>
                    </div>
                  </AccordionItem>
                </Accordion>
              </div>
              
              <div>
                <h4 className="text-md font-medium mb-3">Advantages & Limitations</h4>
                <div className="space-y-4">
                  <div className="p-3 border border-success-200 bg-success-50 dark:bg-success-900/10 rounded-medium">
                    <h5 className="text-sm font-medium text-success-600 mb-2">Advantages</h5>
                    <ul className="space-y-1 text-sm text-success-600">
                      <li className="flex items-start gap-2">
                        <Icon icon="lucide:check" size={16} className="mt-0.5" />
                        <span>Fast and efficient encryption/decryption</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Icon icon="lucide:check" size={16} className="mt-0.5" />
                        <span>Simple implementation</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Icon icon="lucide:check" size={16} className="mt-0.5" />
                        <span>Low computational overhead</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Icon icon="lucide:check" size={16} className="mt-0.5" />
                        <span>Suitable for encrypting large amounts of data</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div className="p-3 border border-danger-200 bg-danger-50 dark:bg-danger-900/10 rounded-medium">
                    <h5 className="text-sm font-medium text-danger-600 mb-2">Limitations</h5>
                    <ul className="space-y-1 text-sm text-danger-600">
                      <li className="flex items-start gap-2">
                        <Icon icon="lucide:x" size={16} className="mt-0.5" />
                        <span>Key distribution problem - how to securely share the key</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Icon icon="lucide:x" size={16} className="mt-0.5" />
                        <span>Requires a separate key for each communication pair</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Icon icon="lucide:x" size={16} className="mt-0.5" />
                        <span>No built-in authentication mechanism</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Icon icon="lucide:x" size={16} className="mt-0.5" />
                        <span>If key is compromised, all encrypted data is vulnerable</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-between">
              <Button 
                variant="flat"
                onPress={() => setActiveModule("basics")}
                startContent={<Icon icon="lucide:arrow-left" />}
              >
                Previous
              </Button>
              <Button 
                color="primary"
                onPress={() => {
                  markModuleComplete("symmetric");
                  setActiveModule("asymmetric");
                }}
                endContent={<Icon icon="lucide:arrow-right" />}
              >
                Next: Asymmetric Encryption
              </Button>
            </div>
          </div>
        );
        
      case "asymmetric":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Asymmetric Encryption</h3>
              <p className="text-sm text-foreground-600">
                Asymmetric encryption uses a pair of keys: a public key for encryption and a private key for decryption.
                This solves the key distribution problem of symmetric encryption.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-md font-medium mb-3">Key Concepts</h4>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <div className="p-1.5 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500">
                      <Icon icon="lucide:key" size={16} />
                    </div>
                    <div>
                      <span className="font-medium">Public Key</span>: Shared openly and used to encrypt data that only the private key holder can decrypt.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="p-1.5 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500">
                      <Icon icon="lucide:key" size={16} />
                    </div>
                    <div>
                      <span className="font-medium">Private Key</span>: Kept secret by the owner and used to decrypt data encrypted with the matching public key.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="p-1.5 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500">
                      <Icon icon="lucide:fingerprint" size={16} />
                    </div>
                    <div>
                      <span className="font-medium">Digital Signatures</span>: Created with a private key to verify the authenticity and integrity of messages.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="p-1.5 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500">
                      <Icon icon="lucide:certificate" size={16} />
                    </div>
                    <div>
                      <span className="font-medium">Certificates</span>: Documents that bind a public key to an entity, verified by a trusted certificate authority.
                    </div>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-md font-medium mb-3">Common Algorithms</h4>
                <div className="space-y-3">
                  <div className="p-3 border border-default-200 rounded-medium">
                    <h5 className="text-sm font-medium mb-1">RSA (Rivest-Shamir-Adleman)</h5>
                    <p className="text-xs text-foreground-600">
                      Based on the difficulty of factoring large prime numbers. Widely used for secure data transmission and digital signatures.
                    </p>
                    <div className="mt-2 text-xs">
                      <span className="text-primary-500 font-medium">Key sizes:</span> 2048, 3072, or 4096 bits
                    </div>
                  </div>
                  
                  <div className="p-3 border border-default-200 rounded-medium">
                    <h5 className="text-sm font-medium mb-1">ECC (Elliptic Curve Cryptography)</h5>
                    <p className="text-xs text-foreground-600">
                      Based on elliptic curve theory. Provides equivalent security to RSA with smaller key sizes, making it more efficient.
                    </p>
                    <div className="mt-2 text-xs">
                      <span className="text-primary-500 font-medium">Key sizes:</span> 256, 384, or 521 bits
                    </div>
                  </div>
                  
                  <div className="p-3 border border-default-200 rounded-medium">
                    <h5 className="text-sm font-medium mb-1">Diffie-Hellman Key Exchange</h5>
                    <p className="text-xs text-foreground-600">
                      Method for securely exchanging cryptographic keys over a public channel without requiring a pre-shared secret.
                    </p>
                    <div className="mt-2 text-xs">
                      <span className="text-primary-500 font-medium">Use case:</span> Establishing shared secrets for symmetric encryption
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-content2 p-4 rounded-medium">
              <h4 className="text-md font-medium mb-3">Asymmetric vs. Symmetric Encryption</h4>
              <div className="overflow-x-auto">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="border-b border-default-200">
                      <th className="py-2 px-4 text-left">Feature</th>
                      <th className="py-2 px-4 text-left">Symmetric</th>
                      <th className="py-2 px-4 text-left">Asymmetric</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-default-200">
                      <td className="py-2 px-4 font-medium">Keys</td>
                      <td className="py-2 px-4">Single shared key</td>
                      <td className="py-2 px-4">Key pair (public and private)</td>
                    </tr>
                    <tr className="border-b border-default-200">
                      <td className="py-2 px-4 font-medium">Speed</td>
                      <td className="py-2 px-4">Fast</td>
                      <td className="py-2 px-4">Slower (10-100x)</td>
                    </tr>
                    <tr className="border-b border-default-200">
                      <td className="py-2 px-4 font-medium">Key Distribution</td>
                      <td className="py-2 px-4">Difficult (requires secure channel)</td>
                      <td className="py-2 px-4">Easy (public key can be shared openly)</td>
                    </tr>
                    <tr className="border-b border-default-200">
                      <td className="py-2 px-4 font-medium">Key Size</td>
                      <td className="py-2 px-4">Smaller (128-256 bits)</td>
                      <td className="py-2 px-4">Larger (2048+ bits for RSA)</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-4 font-medium">Use Cases</td>
                      <td className="py-2 px-4">Bulk data encryption</td>
                      <td className="py-2 px-4">Key exchange, digital signatures</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            
            <div className="flex justify-between">
              <Button 
                variant="flat"
                onPress={() => setActiveModule("symmetric")}
                startContent={<Icon icon="lucide:arrow-left" />}
              >
                Previous
              </Button>
              <Button 
                color="primary"
                onPress={() => {
                  markModuleComplete("asymmetric");
                  setActiveModule("hashing");
                }}
                endContent={<Icon icon="lucide:arrow-right" />}
              >
                Next: Cryptographic Hashing
              </Button>
            </div>
          </div>
        );
        
      case "hashing":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Cryptographic Hashing</h3>
              <p className="text-sm text-foreground-600">
                Cryptographic hash functions convert data of any size into a fixed-size string of bytes, 
                typically represented as a hexadecimal number. They are designed to be one-way functions, 
                making it practically impossible to reverse the process.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-md font-medium mb-3">Properties of Hash Functions</h4>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:check" className="text-primary-500 mt-0.5" />
                    <div>
                      <span className="font-medium">Deterministic</span>: The same input will always produce the same hash output.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:check" className="text-primary-500 mt-0.5" />
                    <div>
                      <span className="font-medium">Fast Computation</span>: Calculating the hash value is efficient.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:check" className="text-primary-500 mt-0.5" />
                    <div>
                      <span className="font-medium">Pre-image Resistance</span>: Given a hash, it's computationally infeasible to find the original input.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:check" className="text-primary-500 mt-0.5" />
                    <div>
                      <span className="font-medium">Collision Resistance</span>: It's difficult to find two different inputs that produce the same hash.
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:check" className="text-primary-500 mt-0.5" />
                    <div>
                      <span className="font-medium">Avalanche Effect</span>: A small change in input produces a significantly different hash output.
                    </div>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-md font-medium mb-3">Common Hash Algorithms</h4>
                <div className="space-y-3">
                  <div className="p-3 border border-default-200 rounded-medium">
                    <div className="flex items-center justify-between">
                      <h5 className="text-sm font-medium">MD5</h5>
                      <span className="text-xs bg-danger-100 text-danger-600 px-2 py-0.5 rounded-full">Deprecated</span>
                    </div>
                    <p className="text-xs text-foreground-600 mt-1">
                      128-bit hash value. Considered cryptographically broken and unsuitable for security applications.
                    </p>
                  </div>
                  
                  <div className="p-3 border border-default-200 rounded-medium">
                    <div className="flex items-center justify-between">
                      <h5 className="text-sm font-medium">SHA-1</h5>
                      <span className="text-xs bg-danger-100 text-danger-600 px-2 py-0.5 rounded-full">Deprecated</span>
                    </div>
                    <p className="text-xs text-foreground-600 mt-1">
                      160-bit hash value. Deprecated due to theoretical attacks. Not recommended for new applications.
                    </p>
                  </div>
                  
                  <div className="p-3 border border-default-200 rounded-medium">
                    <div className="flex items-center justify-between">
                      <h5 className="text-sm font-medium">SHA-256</h5>
                      <span className="text-xs bg-success-100 text-success-600 px-2 py-0.5 rounded-full">Recommended</span>
                    </div>
                    <p className="text-xs text-foreground-600 mt-1">
                      256-bit hash value. Part of the SHA-2 family. Widely used and considered secure.
                    </p>
                  </div>
                  
                  <div className="p-3 border border-default-200 rounded-medium">
                    <div className="flex items-center justify-between">
                      <h5 className="text-sm font-medium">SHA-3</h5>
                      <span className="text-xs bg-success-100 text-success-600 px-2 py-0.5 rounded-full">Recommended</span>
                    </div>
                    <p className="text-xs text-foreground-600 mt-1">
                      Latest member of the SHA family. Designed with a different structure than SHA-2 for improved security.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-md font-medium mb-3">Common Applications</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-3 border border-default-200 rounded-medium">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon icon="lucide:key" className="text-primary-500" />
                    <h5 className="text-sm font-medium">Password Storage</h5>
                  </div>
                  <p className="text-xs text-foreground-600">
                    Storing password hashes instead of plaintext passwords. Should be combined with salting to prevent rainbow table attacks.
                  </p>
                </div>
                
                <div className="p-3 border border-default-200 rounded-medium">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon icon="lucide:file-check" className="text-primary-500" />
                    <h5 className="text-sm font-medium">Data Integrity</h5>
                  </div>
                  <p className="text-xs text-foreground-600">
                    Verifying that files or messages haven't been altered by comparing hash values before and after transmission.
                  </p>
                </div>
                
                <div className="p-3 border border-default-200 rounded-medium">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon icon="lucide:fingerprint" className="text-primary-500" />
                    <h5 className="text-sm font-medium">Digital Signatures</h5>
                  </div>
                  <p className="text-xs text-foreground-600">
                    Creating and verifying digital signatures by hashing data and encrypting the hash with a private key.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex justify-between">
              <Button 
                variant="flat"
                onPress={() => setActiveModule("asymmetric")}
                startContent={<Icon icon="lucide:arrow-left" />}
              >
                Previous
              </Button>
              <Button 
                color="primary"
                onPress={() => {
                  markModuleComplete("hashing");
                  setActiveModule("practical");
                }}
                endContent={<Icon icon="lucide:arrow-right" />}
              >
                Next: Practical Demonstration
              </Button>
            </div>
          </div>
        );
        
      case "practical":
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Practical Encryption Demonstration</h3>
              <p className="text-sm text-foreground-600">
                This interactive demonstration allows you to experiment with different encryption algorithms
                and see how they work in practice.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <Input
                  label="Plaintext"
                  placeholder="Enter text to encrypt"
                  value={plaintext}
                  onValueChange={setPlaintext}
                />
                
                <Input
                  label="Encryption Key"
                  placeholder="Enter your secret key"
                  value={key}
                  onValueChange={setKey}
                />
                
                <Select
                  label="Encryption Algorithm"
                  placeholder="Select algorithm"
                  selectedKeys={[encryptionMethod]}
                  onChange={(e) => setEncryptionMethod(e.target.value)}
                >
                  <SelectItem key="aes" value="aes">AES (Advanced Encryption Standard)</SelectItem>
                  <SelectItem key="des" value="des">DES (Data Encryption Standard)</SelectItem>
                  <SelectItem key="tripledes" value="tripledes">Triple DES</SelectItem>
                  <SelectItem key="rabbit" value="rabbit">Rabbit</SelectItem>
                  <SelectItem key="rc4" value="rc4">RC4</SelectItem>
                </Select>
                
                <div className="flex gap-2">
                  <Button
                    color="primary"
                    onPress={encryptText}
                    className="flex-1"
                    startContent={<Icon icon="lucide:lock" />}
                  >
                    Encrypt
                  </Button>
                  
                  <Button
                    color="primary"
                    variant="flat"
                    onPress={decryptText}
                    className="flex-1"
                    startContent={<Icon icon="lucide:unlock" />}
                    isDisabled={!ciphertext}
                  >
                    Decrypt
                  </Button>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Ciphertext (Encrypted)</label>
                  <div className="border border-default-200 rounded-medium p-3 min-h-[100px] bg-content2 break-all">
                    {ciphertext || <span className="text-foreground-400 text-sm">Encrypted text will appear here</span>}
                  </div>
                </div>
                
                {decryptedText && (
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">Decrypted Text</label>
                    <div className="border border-default-200 rounded-medium p-3 min-h-[60px] bg-content2">
                      {decryptedText}
                    </div>
                  </div>
                )}
                
                <div className="bg-primary-100 dark:bg-primary-900/20 p-4 rounded-medium">
                  <h4 className="text-sm font-medium text-primary-600 mb-2">How It Works</h4>
                  <p className="text-xs text-primary-600">
                    This demonstration uses the CryptoJS library to perform client-side encryption and decryption.
                    The data never leaves your browser, making it secure for educational purposes.
                  </p>
                  <p className="text-xs text-primary-600 mt-2">
                    Try changing the plaintext, key, or algorithm to see how it affects the ciphertext.
                    Notice that the same plaintext with different keys produces completely different ciphertext.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex justify-between">
              <Button 
                variant="flat"
                onPress={() => setActiveModule("hashing")}
                startContent={<Icon icon="lucide:arrow-left" />}
              >
                Previous
              </Button>
              <Button 
                color="success"
                onPress={() => {
                  markModuleComplete("practical");
                }}
                endContent={<Icon icon="lucide:check" />}
              >
                Complete Module
              </Button>
            </div>
          </div>
        );
        
      default:
        return <div>Module not found</div>;
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Encryption Learning</h1>
          <p className="text-foreground-500 mt-1">
            Interactive educational modules on encryption concepts and techniques
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-sm">Progress:</span>
          <Progress 
            value={progress} 
            color="primary"
            size="sm"
            className="w-32 h-2"
          />
          <span className="text-sm font-medium">{progress}%</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Card className="sticky top-4">
            <CardBody>
              <h2 className="text-lg font-semibold mb-4">Learning Modules</h2>
              
              <div className="space-y-2">
                <Button
                  variant={activeModule === "basics" ? "solid" : "flat"}
                  color={activeModule === "basics" ? "primary" : "default"}
                  className="w-full justify-start"
                  onPress={() => setActiveModule("basics")}
                  startContent={
                    completedModules.includes("basics") 
                      ? <Icon icon="lucide:check-circle" className="text-success" /> 
                      : <Icon icon="lucide:book-open" />
                  }
                >
                  1. Encryption Basics
                </Button>
                
                <Button
                  variant={activeModule === "symmetric" ? "solid" : "flat"}
                  color={activeModule === "symmetric" ? "primary" : "default"}
                  className="w-full justify-start"
                  onPress={() => setActiveModule("symmetric")}
                  startContent={
                    completedModules.includes("symmetric") 
                      ? <Icon icon="lucide:check-circle" className="text-success" /> 
                      : <Icon icon="lucide:key" />
                  }
                >
                  2. Symmetric Encryption
                </Button>
                
                <Button
                  variant={activeModule === "asymmetric" ? "solid" : "flat"}
                  color={activeModule === "asymmetric" ? "primary" : "default"}
                  className="w-full justify-start"
                  onPress={() => setActiveModule("asymmetric")}
                  startContent={
                    completedModules.includes("asymmetric") 
                      ? <Icon icon="lucide:check-circle" className="text-success" /> 
                      : <Icon icon="lucide:key-square" />
                  }
                >
                  3. Asymmetric Encryption
                </Button>
                
                <Button
                  variant={activeModule === "hashing" ? "solid" : "flat"}
                  color={activeModule === "hashing" ? "primary" : "default"}
                  className="w-full justify-start"
                  onPress={() => setActiveModule("hashing")}
                  startContent={
                    completedModules.includes("hashing") 
                      ? <Icon icon="lucide:check-circle" className="text-success" /> 
                      : <Icon icon="lucide:hash" />
                  }
                >
                  4. Cryptographic Hashing
                </Button>
                
                <Button
                  variant={activeModule === "practical" ? "solid" : "flat"}
                  color={activeModule === "practical" ? "primary" : "default"}
                  className="w-full justify-start"
                  onPress={() => setActiveModule("practical")}
                  startContent={
                    completedModules.includes("practical") 
                      ? <Icon icon="lucide:check-circle" className="text-success" /> 
                      : <Icon icon="lucide:code" />
                  }
                >
                  5. Practical Demonstration
                </Button>
              </div>
              
              {completedModules.length === 5 && (
                <div className="mt-6 p-3 bg-success-100 dark:bg-success-900/20 rounded-medium">
                  <div className="flex items-center gap-2 text-success-600 font-medium mb-1">
                    <Icon icon="lucide:award" />
                    <span>Course Completed!</span>
                  </div>
                  <p className="text-xs text-success-600">
                    Congratulations! You've completed all the encryption learning modules.
                  </p>
                </div>
              )}
            </CardBody>
          </Card>
        </div>
        
        <div className="lg:col-span-3">
          <Card>
            <CardBody>
              {renderModuleContent()}
            </CardBody>
          </Card>
          
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardBody>
                <h2 className="text-lg font-semibold mb-4">Additional Resources</h2>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:book" className="text-primary-500 mt-0.5" />
                    <div>
                      <span className="font-medium">Cryptography and Network Security</span>
                      <p className="text-xs text-foreground-500">
                        Comprehensive textbook covering principles and practices of cryptography
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:video" className="text-primary-500 mt-0.5" />
                    <div>
                      <span className="font-medium">Cryptography I (Coursera)</span>
                      <p className="text-xs text-foreground-500">
                        Online course by Stanford University covering modern cryptography
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:globe" className="text-primary-500 mt-0.5" />
                    <div>
                      <span className="font-medium">Cryptopals Crypto Challenges</span>
                      <p className="text-xs text-foreground-500">
                        Hands-on cryptography challenges to test your understanding
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:file-text" className="text-primary-500 mt-0.5" />
                    <div>
                      <span className="font-medium">NIST Cryptographic Standards</span>
                      <p className="text-xs text-foreground-500">
                        Official standards and guidelines for cryptographic algorithms
                      </p>
                    </div>
                  </li>
                </ul>
              </CardBody>
            </Card>
            
            <Card>
              <CardBody>
                <h2 className="text-lg font-semibold mb-4">Certification Paths</h2>
                <div className="space-y-3">
                  <div className="p-3 border border-default-200 rounded-medium">
                    <h3 className="text-sm font-medium">CompTIA Security+</h3>
                    <p className="text-xs text-foreground-600 mt-1">
                      Entry-level certification covering cryptography fundamentals and security concepts.
                    </p>
                  </div>
                  
                  <div className="p-3 border border-default-200 rounded-medium">
                    <h3 className="text-sm font-medium">Certified Information Systems Security Professional (CISSP)</h3>
                    <p className="text-xs text-foreground-600 mt-1">
                      Advanced certification with comprehensive coverage of cryptography and security architecture.
                    </p>
                  </div>
                  
                  <div className="p-3 border border-default-200 rounded-medium">
                    <h3 className="text-sm font-medium">Certified Encryption Specialist (ECES)</h3>
                    <p className="text-xs text-foreground-600 mt-1">
                      Specialized certification focused on encryption technologies and implementation.
                    </p>
                  </div>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};