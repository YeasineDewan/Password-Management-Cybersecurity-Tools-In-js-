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
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Spinner
} from "@heroui/react";
import { Icon } from "@iconify/react";
import CryptoJS from "crypto-js";

type HashAlgorithm = "md5" | "sha1" | "sha256" | "sha512" | "sha3" | "ripemd160";

export const HashingTool = () => {
  const [text, setText] = React.useState("");
  const [algorithm, setAlgorithm] = React.useState<HashAlgorithm>("sha256");
  const [hashResults, setHashResults] = React.useState<Record<HashAlgorithm, string>>({
    md5: "",
    sha1: "",
    sha256: "",
    sha512: "",
    sha3: "",
    ripemd160: ""
  });
  const [isLoading, setIsLoading] = React.useState(false);
  const [copied, setCopied] = React.useState<HashAlgorithm | null>(null);
  const [showAllHashes, setShowAllHashes] = React.useState(false);
  const [file, setFile] = React.useState<File | null>(null);
  const [fileHash, setFileHash] = React.useState<string>("");
  const [fileHashLoading, setFileHashLoading] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const generateHash = (text: string, algorithm: HashAlgorithm): string => {
    if (!text) return "";
    
    switch (algorithm) {
      case "md5":
        return CryptoJS.MD5(text).toString();
      case "sha1":
        return CryptoJS.SHA1(text).toString();
      case "sha256":
        return CryptoJS.SHA256(text).toString();
      case "sha512":
        return CryptoJS.SHA512(text).toString();
      case "sha3":
        return CryptoJS.SHA3(text).toString();
      case "ripemd160":
        return CryptoJS.RIPEMD160(text).toString();
      default:
        return CryptoJS.SHA256(text).toString();
    }
  };

  const handleGenerateHash = () => {
    if (!text) return;
    
    setIsLoading(true);
    
    // Simulate processing time for better UX
    setTimeout(() => {
      const result = generateHash(text, algorithm);
      setHashResults(prev => ({
        ...prev,
        [algorithm]: result
      }));
      setIsLoading(false);
    }, 300);
  };

  const handleGenerateAllHashes = () => {
    if (!text) return;
    
    setIsLoading(true);
    setShowAllHashes(true);
    
    // Simulate processing time for better UX
    setTimeout(() => {
      const algorithms: HashAlgorithm[] = ["md5", "sha1", "sha256", "sha512", "sha3", "ripemd160"];
      const results: Record<HashAlgorithm, string> = {} as Record<HashAlgorithm, string>;
      
      algorithms.forEach(algo => {
        results[algo] = generateHash(text, algo);
      });
      
      setHashResults(results);
      setIsLoading(false);
    }, 500);
  };

  const copyToClipboard = (hash: string, algorithm: HashAlgorithm) => {
    navigator.clipboard.writeText(hash);
    setCopied(algorithm);
    setTimeout(() => setCopied(null), 2000);
  };

  const getAlgorithmDescription = (algo: HashAlgorithm): string => {
    switch (algo) {
      case "md5":
        return "Fast but vulnerable to collisions. Not recommended for security-critical applications.";
      case "sha1":
        return "Deprecated for security applications. 160-bit hash value.";
      case "sha256":
        return "Widely used. Part of SHA-2 family. 256-bit hash value.";
      case "sha512":
        return "Stronger variant of SHA-2. 512-bit hash value.";
      case "sha3":
        return "Latest member of the SHA family. Highly secure.";
      case "ripemd160":
        return "European alternative to SHA. 160-bit hash value.";
      default:
        return "";
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      generateFileHash(e.target.files[0], algorithm);
    }
  };

  const generateFileHash = (file: File, algorithm: HashAlgorithm) => {
    setFileHashLoading(true);
    
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const fileContent = event.target?.result as ArrayBuffer;
        const wordArray = CryptoJS.lib.WordArray.create(fileContent);
        let hash = "";
        
        switch (algorithm) {
          case "md5":
            hash = CryptoJS.MD5(wordArray).toString();
            break;
          case "sha1":
            hash = CryptoJS.SHA1(wordArray).toString();
            break;
          case "sha256":
            hash = CryptoJS.SHA256(wordArray).toString();
            break;
          case "sha512":
            hash = CryptoJS.SHA512(wordArray).toString();
            break;
          case "sha3":
            hash = CryptoJS.SHA3(wordArray).toString();
            break;
          case "ripemd160":
            hash = CryptoJS.RIPEMD160(wordArray).toString();
            break;
          default:
            hash = CryptoJS.SHA256(wordArray).toString();
        }
        
        setFileHash(hash);
        setFileHashLoading(false);
      } catch (err) {
        setFileHashLoading(false);
        setFileHash("");
      }
    };
    
    reader.readAsArrayBuffer(file);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-foreground">Hashing Tool</h1>
        <Button
          color="primary"
          variant="flat"
          startContent={<Icon icon="lucide:settings" />}
        >
          Advanced Options
        </Button>
      </div>
      
      <div className="space-y-6">
        <Card>
          <CardBody>
            <h2 className="text-xl font-semibold mb-4">Text Hashing</h2>
            
            <div className="space-y-4">
              <Textarea
                label="Text to Hash"
                placeholder="Enter text to generate hash"
                value={text}
                onValueChange={setText}
                minRows={3}
              />
              
              <div className="flex flex-col md:flex-row gap-4">
                <Select
                  label="Hash Algorithm"
                  placeholder="Select algorithm"
                  selectedKeys={[algorithm]}
                  className="md:w-1/2"
                  onSelectionChange={(keys) => setAlgorithm(Array.from(keys)[0] as HashAlgorithm)}
                >
                  <SelectItem key="md5">MD5</SelectItem>
                  <SelectItem key="sha1">SHA-1</SelectItem>
                  <SelectItem key="sha256">SHA-256 (Recommended)</SelectItem>
                  <SelectItem key="sha512">SHA-512</SelectItem>
                  <SelectItem key="sha3">SHA-3</SelectItem>
                  <SelectItem key="ripemd160">RIPEMD-160</SelectItem>
                </Select>
                
                <div className="flex gap-2 md:ml-auto">
                  <Button
                    color="primary"
                    variant="flat"
                    onPress={handleGenerateAllHashes}
                    isLoading={isLoading}
                    startContent={!isLoading && <Icon icon="lucide:list" />}
                  >
                    Generate All Hashes
                  </Button>
                  
                  <Button
                    color="primary"
                    onPress={handleGenerateHash}
                    isLoading={isLoading}
                    startContent={!isLoading && <Icon icon="lucide:hash" />}
                  >
                    Generate Hash
                  </Button>
                </div>
              </div>
              
              {!showAllHashes && hashResults[algorithm] && (
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{algorithm.toUpperCase()} Hash:</span>
                    <Tooltip content={copied === algorithm ? "Copied!" : "Copy to clipboard"}>
                      <Button
                        size="sm"
                        variant="light"
                        onPress={() => copyToClipboard(hashResults[algorithm], algorithm)}
                        startContent={<Icon icon={copied === algorithm ? "lucide:check" : "lucide:copy"} />}
                      >
                        {copied === algorithm ? "Copied" : "Copy"}
                      </Button>
                    </Tooltip>
                  </div>
                  <Input
                    value={hashResults[algorithm]}
                    readOnly
                    className="font-mono text-sm"
                  />
                  <p className="text-xs text-foreground-500 mt-2">
                    {getAlgorithmDescription(algorithm)}
                  </p>
                </div>
              )}
              
              {showAllHashes && (
                <div className="mt-4">
                  <h3 className="text-md font-medium mb-3">All Hash Results</h3>
                  <Table 
                    aria-label="Hash results" 
                    removeWrapper
                    className="border border-default-200 rounded-medium overflow-hidden"
                  >
                    <TableHeader>
                      <TableColumn>ALGORITHM</TableColumn>
                      <TableColumn>HASH VALUE</TableColumn>
                      <TableColumn width={100}>ACTION</TableColumn>
                    </TableHeader>
                    <TableBody>
                      {Object.entries(hashResults).map(([algo, hash]) => (
                        <TableRow key={algo}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{algo.toUpperCase()}</div>
                              <div className="text-xs text-foreground-500">
                                {getAlgorithmDescription(algo as HashAlgorithm).split('.')[0]}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="font-mono text-xs truncate max-w-[300px]">
                              {hash}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Tooltip content={copied === algo ? "Copied!" : "Copy hash"}>
                              <Button
                                size="sm"
                                isIconOnly
                                variant="light"
                                onPress={() => copyToClipboard(hash, algo as HashAlgorithm)}
                              >
                                <Icon icon={copied === algo ? "lucide:check" : "lucide:copy"} />
                              </Button>
                            </Tooltip>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </CardBody>
        </Card>
        
        {/* New File Hashing Card */}
        <Card>
          <CardBody>
            <h2 className="text-xl font-semibold mb-4">File Hashing</h2>
            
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
                        onPress={() => {
                          setFile(null);
                          setFileHash("");
                        }}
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
                <Select
                  label="Hash Algorithm"
                  placeholder="Select algorithm"
                  selectedKeys={[algorithm]}
                  className="md:w-1/2"
                  onSelectionChange={(keys) => {
                    const newAlgo = Array.from(keys)[0] as HashAlgorithm;
                    setAlgorithm(newAlgo);
                    if (file) {
                      generateFileHash(file, newAlgo);
                    }
                  }}
                >
                  <SelectItem key="md5">MD5</SelectItem>
                  <SelectItem key="sha1">SHA-1</SelectItem>
                  <SelectItem key="sha256">SHA-256 (Recommended)</SelectItem>
                  <SelectItem key="sha512">SHA-512</SelectItem>
                  <SelectItem key="sha3">SHA-3</SelectItem>
                  <SelectItem key="ripemd160">RIPEMD-160</SelectItem>
                </Select>
                
                <div className="flex-1 flex items-end">
                  <Button
                    color="primary"
                    fullWidth
                    isDisabled={!file}
                    isLoading={fileHashLoading}
                    onPress={() => file && generateFileHash(file, algorithm)}
                    startContent={!fileHashLoading && <Icon icon="lucide:refresh-cw" />}
                  >
                    Generate File Hash
                  </Button>
                </div>
              </div>
              
              {fileHash && (
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{algorithm.toUpperCase()} File Hash:</span>
                    <Tooltip content="Copy to clipboard">
                      <Button
                        size="sm"
                        variant="light"
                        onPress={() => {
                          navigator.clipboard.writeText(fileHash);
                          setCopied(algorithm);
                          setTimeout(() => setCopied(null), 2000);
                        }}
                        startContent={<Icon icon={copied === algorithm ? "lucide:check" : "lucide:copy"} />}
                      >
                        {copied === algorithm ? "Copied" : "Copy"}
                      </Button>
                    </Tooltip>
                  </div>
                  <Input
                    value={fileHash}
                    readOnly
                    className="font-mono text-sm"
                  />
                  <p className="text-xs text-foreground-500 mt-2">
                    {getAlgorithmDescription(algorithm)}
                  </p>
                </div>
              )}
            </div>
          </CardBody>
        </Card>
        
        <Card>
          <CardBody>
            <h3 className="text-lg font-medium mb-3">About Hashing</h3>
            <p className="text-sm text-foreground-600 mb-4">
              Hashing is a one-way process that converts data of any size into a fixed-length string. 
              Unlike encryption, hashing cannot be reversed to obtain the original data.
            </p>
            
            <h4 className="text-md font-medium mb-2">Common Uses:</h4>
            <ul className="space-y-2 text-sm text-foreground-600">
              <li className="flex items-start gap-2">
                <Icon icon="lucide:check" className="text-success mt-0.5" />
                <span>Password storage (never store plain text passwords)</span>
              </li>
              <li className="flex items-start gap-2">
                <Icon icon="lucide:check" className="text-success mt-0.5" />
                <span>Data integrity verification</span>
              </li>
              <li className="flex items-start gap-2">
                <Icon icon="lucide:check" className="text-success mt-0.5" />
                <span>Digital signatures</span>
              </li>
              <li className="flex items-start gap-2">
                <Icon icon="lucide:check" className="text-success mt-0.5" />
                <span>File checksums</span>
              </li>
            </ul>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};