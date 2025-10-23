import React from "react";
import { 
  Card, 
  CardBody, 
  Button, 
  Input, 
  Progress,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  Tooltip,
  Tabs,
  Tab,
  Select,
  SelectItem
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

interface PortInfo {
  port: number;
  service: string;
  state: "open" | "closed" | "filtered";
  version?: string;
  risk: "low" | "medium" | "high" | "none";
}

interface HostInfo {
  ip: string;
  hostname?: string;
  os?: string;
  status: "up" | "down";
  openPorts: number;
  lastScan: Date;
}

export const NetworkScanner = () => {
  const [target, setTarget] = React.useState("");
  const [scanType, setScanType] = React.useState<"port" | "host" | "vulnerability">("port");
  const [isScanning, setIsScanning] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [scanComplete, setScanComplete] = React.useState(false);
  const [portResults, setPortResults] = React.useState<PortInfo[]>([]);
  const [hostResults, setHostResults] = React.useState<HostInfo[]>([]);
  const [scanOptions, setScanOptions] = React.useState({
    portRange: "common",
    scanSpeed: "normal",
    timeout: 5,
  });
  
  const startScan = () => {
    if (!target) return;
    
    setIsScanning(true);
    setProgress(0);
    setScanComplete(false);
    setPortResults([]);
    setHostResults([]);
    
    // Simulate scan progress
    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + Math.random() * 5;
        if (newProgress >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          setScanComplete(true);
          generateResults();
          return 100;
        }
        return newProgress;
      });
    }, 200);
  };
  
  const generateResults = () => {
    if (scanType === "port") {
      // Generate mock port scan results
      const mockPorts: PortInfo[] = [
        { port: 21, service: "FTP", state: "open", version: "vsftpd 3.0.3", risk: "medium" },
        { port: 22, service: "SSH", state: "open", version: "OpenSSH 8.2p1", risk: "low" },
        { port: 25, service: "SMTP", state: "filtered", risk: "medium" },
        { port: 80, service: "HTTP", state: "open", version: "Apache 2.4.41", risk: "medium" },
        { port: 443, service: "HTTPS", state: "open", version: "Apache 2.4.41", risk: "low" },
        { port: 3306, service: "MySQL", state: "open", version: "MySQL 5.7.32", risk: "high" },
        { port: 3389, service: "RDP", state: "filtered", risk: "high" },
        { port: 8080, service: "HTTP-Proxy", state: "closed", risk: "none" },
      ];
      setPortResults(mockPorts);
    } else if (scanType === "host") {
      // Generate mock host scan results
      const mockHosts: HostInfo[] = [
        { ip: "192.168.1.1", hostname: "router.local", status: "up", os: "Linux 3.x", openPorts: 3, lastScan: new Date() },
        { ip: "192.168.1.2", hostname: "desktop-pc", status: "up", os: "Windows 10", openPorts: 5, lastScan: new Date() },
        { ip: "192.168.1.3", hostname: "laptop-mac", status: "up", os: "macOS 11.2", openPorts: 2, lastScan: new Date() },
        { ip: "192.168.1.4", status: "down", openPorts: 0, lastScan: new Date() },
        { ip: "192.168.1.5", hostname: "nas-server", status: "up", os: "FreeBSD 12.2", openPorts: 7, lastScan: new Date() },
      ];
      setHostResults(mockHosts);
    }
  };
  
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high": return "danger";
      case "medium": return "warning";
      case "low": return "success";
      default: return "default";
    }
  };
  
  const getStateColor = (state: string) => {
    switch (state) {
      case "open": return "success";
      case "filtered": return "warning";
      case "closed": return "default";
      default: return "default";
    }
  };
  
  const getStatusColor = (status: string) => {
    return status === "up" ? "success" : "danger";
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Network Scanner</h1>
          <p className="text-foreground-500 mt-1">
            Educational simulation of network scanning techniques for security training
          </p>
        </div>
        <Chip color="warning" variant="flat">Educational Use Only</Chip>
      </div>
      
      <div className="space-y-6">
        <Card>
          <CardBody>
            <h2 className="text-xl font-semibold mb-4">Network Scan Simulator</h2>
            
            <Tabs 
              aria-label="Scan options" 
              selectedKey={scanType}
              onSelectionChange={(key) => setScanType(key as "port" | "host" | "vulnerability")}
              color="primary"
              variant="underlined"
            >
              <Tab 
                key="port" 
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:radio" />
                    <span>Port Scan</span>
                  </div>
                }
              >
                <div className="pt-4 space-y-4">
                  <p className="text-sm text-foreground-600">
                    Port scanning is used to identify open ports and services running on a target system.
                    This simulation demonstrates how security professionals can detect potential vulnerabilities.
                  </p>
                  
                  <div className="flex flex-col md:flex-row gap-4">
                    <Input
                      label="Target IP Address"
                      placeholder="Enter IP address (e.g., 192.168.1.1)"
                      value={target}
                      onValueChange={setTarget}
                      className="flex-1"
                      startContent={<Icon icon="lucide:server" className="text-default-400" />}
                    />
                    
                    <Select
                      label="Port Range"
                      className="md:w-1/3"
                      selectedKeys={[scanOptions.portRange]}
                      onSelectionChange={(keys) => setScanOptions({...scanOptions, portRange: Array.from(keys)[0] as string})}
                    >
                      <SelectItem key="common">Common Ports (1-1024)</SelectItem>
                      <SelectItem key="all">All Ports (1-65535)</SelectItem>
                      <SelectItem key="custom">Custom Range</SelectItem>
                    </Select>
                  </div>
                  
                  <div className="flex flex-col md:flex-row gap-4">
                    <Select
                      label="Scan Speed"
                      className="flex-1"
                      selectedKeys={[scanOptions.scanSpeed]}
                      onSelectionChange={(keys) => setScanOptions({...scanOptions, scanSpeed: Array.from(keys)[0] as string})}
                    >
                      <SelectItem key="slow">Slow (Stealthy)</SelectItem>
                      <SelectItem key="normal">Normal</SelectItem>
                      <SelectItem key="fast">Fast (Noisy)</SelectItem>
                    </Select>
                    
                    <Select
                      label="Timeout (seconds)"
                      className="flex-1"
                      selectedKeys={[scanOptions.timeout.toString()]}
                      onSelectionChange={(keys) => setScanOptions({...scanOptions, timeout: parseInt(Array.from(keys)[0] as string)})}
                    >
                      <SelectItem key="1">1 second</SelectItem>
                      <SelectItem key="5">5 seconds</SelectItem>
                      <SelectItem key="10">10 seconds</SelectItem>
                    </Select>
                  </div>
                </div>
              </Tab>
              
              <Tab 
                key="host" 
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:network" />
                    <span>Host Discovery</span>
                  </div>
                }
              >
                <div className="pt-4 space-y-4">
                  <p className="text-sm text-foreground-600">
                    Host discovery identifies active hosts on a network. This simulation demonstrates
                    techniques used to map network topology and find potential targets.
                  </p>
                  
                  <div className="flex flex-col md:flex-row gap-4">
                    <Input
                      label="Network Range"
                      placeholder="Enter network range (e.g., 192.168.1.0/24)"
                      value={target}
                      onValueChange={setTarget}
                      className="flex-1"
                      startContent={<Icon icon="lucide:network" className="text-default-400" />}
                    />
                    
                    <Select
                      label="Discovery Method"
                      className="md:w-1/3"
                    >
                      <SelectItem key="ping">ICMP Echo (Ping)</SelectItem>
                      <SelectItem key="arp">ARP Scan</SelectItem>
                      <SelectItem key="tcp">TCP SYN Scan</SelectItem>
                    </Select>
                  </div>
                </div>
              </Tab>
              
              <Tab 
                key="vulnerability" 
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:shield-alert" />
                    <span>Vulnerability Scan</span>
                  </div>
                }
              >
                <div className="pt-4 space-y-4">
                  <p className="text-sm text-foreground-600">
                    Vulnerability scanning identifies security weaknesses in systems and networks.
                    This simulation demonstrates how to detect potential security issues.
                  </p>
                  
                  <div className="flex flex-col md:flex-row gap-4">
                    <Input
                      label="Target"
                      placeholder="Enter IP address or hostname"
                      value={target}
                      onValueChange={setTarget}
                      className="flex-1"
                      startContent={<Icon icon="lucide:shield-alert" className="text-default-400" />}
                    />
                    
                    <Select
                      label="Scan Profile"
                      className="md:w-1/3"
                    >
                      <SelectItem key="basic">Basic Scan</SelectItem>
                      <SelectItem key="full">Full Scan</SelectItem>
                      <SelectItem key="web">Web Application Scan</SelectItem>
                    </Select>
                  </div>
                  
                  <div className="bg-warning-100 dark:bg-warning-900/20 p-4 rounded-medium">
                    <div className="flex items-start gap-2">
                      <Icon icon="lucide:alert-triangle" className="text-warning-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-warning-600">Educational Purpose Only</p>
                        <p className="text-xs text-warning-600 mt-1">
                          This is a simulation for educational purposes. In a real environment, always ensure you have proper authorization before performing vulnerability scans.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Tab>
            </Tabs>
            
            <div className="flex justify-end mt-6">
              <Button
                color="primary"
                isLoading={isScanning}
                onPress={startScan}
                startContent={!isScanning && <Icon icon="lucide:scan" />}
                isDisabled={!target}
              >
                Start Scan
              </Button>
            </div>
            
            {isScanning && (
              <div className="mt-6 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Scan in progress...</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <Progress
                  value={progress}
                  color="primary"
                  aria-label="Scan progress"
                  className="h-2"
                />
                <div className="flex gap-2 items-center text-xs text-foreground-500 animate-pulse">
                  <Icon icon="lucide:loader-2" className="animate-spin" />
                  <span>
                    {scanType === "port" 
                      ? "Probing ports and identifying services..." 
                      : scanType === "host" 
                      ? "Discovering active hosts on network..." 
                      : "Checking for vulnerabilities..."}
                  </span>
                </div>
              </div>
            )}
            
            {scanComplete && scanType === "port" && (
              <div className="mt-6">
                <h3 className="text-lg font-medium mb-3">Port Scan Results</h3>
                
                <Table 
                  aria-label="Port scan results" 
                  removeWrapper
                  className="border border-default-200 rounded-medium overflow-hidden"
                >
                  <TableHeader>
                    <TableColumn>PORT</TableColumn>
                    <TableColumn>SERVICE</TableColumn>
                    <TableColumn>STATE</TableColumn>
                    <TableColumn>VERSION</TableColumn>
                    <TableColumn>RISK</TableColumn>
                  </TableHeader>
                  <TableBody>
                    {portResults.map((port) => (
                      <TableRow key={port.port}>
                        <TableCell>{port.port}</TableCell>
                        <TableCell>{port.service}</TableCell>
                        <TableCell>
                          <Chip 
                            color={getStateColor(port.state) as any} 
                            variant="flat"
                            size="sm"
                          >
                            {port.state}
                          </Chip>
                        </TableCell>
                        <TableCell>{port.version || "Unknown"}</TableCell>
                        <TableCell>
                          <Chip 
                            color={getRiskColor(port.risk) as any} 
                            variant="flat"
                            size="sm"
                          >
                            {port.risk}
                          </Chip>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                
                <div className="mt-4 flex justify-end">
                  <Button
                    color="primary"
                    variant="flat"
                    startContent={<Icon icon="lucide:download" />}
                  >
                    Export Results
                  </Button>
                </div>
              </div>
            )}
            
            {scanComplete && scanType === "host" && (
              <div className="mt-6">
                <h3 className="text-lg font-medium mb-3">Host Discovery Results</h3>
                
                <Table 
                  aria-label="Host discovery results" 
                  removeWrapper
                  className="border border-default-200 rounded-medium overflow-hidden"
                >
                  <TableHeader>
                    <TableColumn>IP ADDRESS</TableColumn>
                    <TableColumn>HOSTNAME</TableColumn>
                    <TableColumn>STATUS</TableColumn>
                    <TableColumn>OS</TableColumn>
                    <TableColumn>OPEN PORTS</TableColumn>
                    <TableColumn>ACTIONS</TableColumn>
                  </TableHeader>
                  <TableBody>
                    {hostResults.map((host) => (
                      <TableRow key={host.ip}>
                        <TableCell>{host.ip}</TableCell>
                        <TableCell>{host.hostname || "Unknown"}</TableCell>
                        <TableCell>
                          <Chip 
                            color={getStatusColor(host.status) as any} 
                            variant="flat"
                            size="sm"
                          >
                            {host.status}
                          </Chip>
                        </TableCell>
                        <TableCell>{host.os || "Unknown"}</TableCell>
                        <TableCell>{host.openPorts}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Tooltip content="Scan Ports">
                              <Button size="sm" isIconOnly variant="light">
                                <Icon icon="lucide:radio" width={16} height={16} />
                              </Button>
                            </Tooltip>
                            <Tooltip content="Details">
                              <Button size="sm" isIconOnly variant="light">
                                <Icon icon="lucide:info" width={16} height={16} />
                              </Button>
                            </Tooltip>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                
                <div className="mt-4 flex justify-end">
                  <Button
                    color="primary"
                    variant="flat"
                    startContent={<Icon icon="lucide:download" />}
                  >
                    Export Results
                  </Button>
                </div>
              </div>
            )}
          </CardBody>
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardBody>
              <h2 className="text-lg font-semibold mb-4">Common Network Scanning Techniques</h2>
              <div className="space-y-4">
                <div className="p-3 border border-default-200 rounded-medium">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon icon="lucide:send" className="text-primary-500" />
                    <h3 className="font-medium">TCP SYN Scan</h3>
                  </div>
                  <p className="text-sm text-foreground-600">
                    Sends SYN packets and analyzes responses to determine port status without completing the TCP handshake.
                  </p>
                </div>
                
                <div className="p-3 border border-default-200 rounded-medium">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon icon="lucide:activity" className="text-primary-500" />
                    <h3 className="font-medium">UDP Scan</h3>
                  </div>
                  <p className="text-sm text-foreground-600">
                    Sends UDP packets to identify services running on UDP ports, which are often overlooked in security assessments.
                  </p>
                </div>
                
                <div className="p-3 border border-default-200 rounded-medium">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon icon="lucide:fingerprint" className="text-primary-500" />
                    <h3 className="font-medium">OS Fingerprinting</h3>
                  </div>
                  <p className="text-sm text-foreground-600">
                    Analyzes network responses to determine the operating system running on a target host.
                  </p>
                </div>
                
                <div className="p-3 border border-default-200 rounded-medium">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon icon="lucide:scan" className="text-primary-500" />
                    <h3 className="font-medium">Version Detection</h3>
                  </div>
                  <p className="text-sm text-foreground-600">
                    Probes open ports to determine the exact version of services running, which helps identify vulnerabilities.
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
          
          <Card>
            <CardBody>
              <h2 className="text-lg font-semibold mb-4">Ethical Considerations</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-full bg-warning-100 dark:bg-warning-900/20 text-warning-500">
                    <Icon icon="lucide:shield" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium mb-1">Always Get Permission</h3>
                    <p className="text-sm text-foreground-600">
                      Scanning networks without explicit permission is illegal in most jurisdictions and could result in serious legal consequences.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-full bg-warning-100 dark:bg-warning-900/20 text-warning-500">
                    <Icon icon="lucide:file-text" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium mb-1">Document Everything</h3>
                    <p className="text-sm text-foreground-600">
                      Maintain detailed records of all authorized scanning activities, including scope, timing, and findings.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-full bg-warning-100 dark:bg-warning-900/20 text-warning-500">
                    <Icon icon="lucide:clock" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium mb-1">Minimize Impact</h3>
                    <p className="text-sm text-foreground-600">
                      Schedule scans during off-peak hours and use techniques that minimize disruption to network services.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-full bg-warning-100 dark:bg-warning-900/20 text-warning-500">
                    <Icon icon="lucide:eye" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium mb-1">Respect Privacy</h3>
                    <p className="text-sm text-foreground-600">
                      Handle any discovered data with appropriate confidentiality and follow responsible disclosure practices.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-primary-100 dark:bg-primary-900/20 rounded-medium">
                <div className="flex items-center gap-2 text-primary-600 font-medium mb-2">
                  <Icon icon="lucide:book-open" />
                  <span>Educational Resources</span>
                </div>
                <p className="text-sm text-primary-600">
                  This tool is designed for educational purposes to help security professionals understand network scanning techniques. For comprehensive training, consider courses from SANS, Offensive Security, or EC-Council.
                </p>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};