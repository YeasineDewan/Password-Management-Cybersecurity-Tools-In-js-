import React from "react";
import { 
  Card, 
  CardBody, 
  Button, 
  Progress, 
  Chip,
  Divider,
  Accordion,
  AccordionItem,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Input,
  Tooltip
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

interface SecurityItem {
  id: string;
  name: string;
  description: string;
  status: "secure" | "warning" | "critical" | "unknown";
  recommendations: string[];
  details?: string;
}

export const SecurityAssessment = () => {
  const [isAssessing, setIsAssessing] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [assessmentComplete, setAssessmentComplete] = React.useState(false);
  const [securityScore, setSecurityScore] = React.useState(0);
  const [domain, setDomain] = React.useState("");
  const [securityItems, setSecurityItems] = React.useState<SecurityItem[]>([]);
  
  const runAssessment = () => {
    if (!domain) return;
    
    setIsAssessing(true);
    setProgress(0);
    setAssessmentComplete(false);
    
    // Simulate assessment progress
    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + Math.random() * 10;
        if (newProgress >= 100) {
          clearInterval(interval);
          setIsAssessing(false);
          setAssessmentComplete(true);
          generateResults();
          return 100;
        }
        return newProgress;
      });
    }, 300);
  };
  
  const generateResults = () => {
    // Generate mock security assessment results
    const mockItems: SecurityItem[] = [
      {
        id: "ssl-cert",
        name: "SSL Certificate",
        description: "Validates the security of the SSL certificate configuration",
        status: "secure",
        recommendations: ["Certificate is valid and properly configured"],
        details: "Valid until: Dec 31, 2024 | Issued by: DigiCert Inc | 2048-bit RSA"
      },
      {
        id: "headers-sec",
        name: "Security Headers",
        description: "Checks for proper implementation of security headers",
        status: "warning",
        recommendations: [
          "Implement Content-Security-Policy header",
          "Add X-Frame-Options header to prevent clickjacking"
        ],
        details: "Missing critical security headers that protect against common web vulnerabilities"
      },
      {
        id: "vuln-scan",
        name: "Vulnerability Scan",
        description: "Scans for known vulnerabilities in web applications",
        status: "critical",
        recommendations: [
          "Update server software to patch CVE-2023-1234",
          "Remove exposed .git directory",
          "Disable directory listing"
        ],
        details: "3 critical vulnerabilities detected that could lead to unauthorized access"
      },
      {
        id: "dns-sec",
        name: "DNS Security",
        description: "Evaluates DNS configuration security",
        status: "secure",
        recommendations: ["DNS configuration is secure"],
        details: "DNSSEC is properly configured, protecting against DNS spoofing attacks"
      },
      {
        id: "open-ports",
        name: "Open Ports",
        description: "Scans for unnecessarily open ports",
        status: "warning",
        recommendations: [
          "Close port 21 (FTP) if not required",
          "Restrict access to port 3389 (RDP)"
        ],
        details: "Several non-essential ports are exposed to the internet"
      },
      {
        id: "email-sec",
        name: "Email Security",
        description: "Checks email security configurations like SPF, DKIM, and DMARC",
        status: "critical",
        recommendations: [
          "Implement SPF record",
          "Configure DKIM signing",
          "Add DMARC policy"
        ],
        details: "Email domain is vulnerable to spoofing and phishing attacks"
      },
    ];
    
    setSecurityItems(mockItems);
    
    // Calculate security score based on findings
    const secureCount = mockItems.filter(item => item.status === "secure").length;
    const score = Math.round((secureCount / mockItems.length) * 100);
    setSecurityScore(score);
  };
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case "secure": return "success";
      case "warning": return "warning";
      case "critical": return "danger";
      default: return "default";
    }
  };
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "secure": return "lucide:shield-check";
      case "warning": return "lucide:alert-circle";
      case "critical": return "lucide:alert-triangle";
      default: return "lucide:help-circle";
    }
  };
  
  const getScoreColor = () => {
    if (securityScore < 50) return "danger";
    if (securityScore < 75) return "warning";
    return "success";
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Security Assessment</h1>
          <p className="text-foreground-500 mt-1">
            Comprehensive security evaluation of domains, networks, and applications
          </p>
        </div>
        <Button
          color="primary"
          variant="flat"
          startContent={<Icon icon="lucide:download" />}
          isDisabled={!assessmentComplete}
        >
          Export Report
        </Button>
      </div>
      
      <div className="space-y-6">
        <Card>
          <CardBody>
            <h2 className="text-xl font-semibold mb-4">Domain Security Assessment</h2>
            
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <Input
                label="Domain or IP Address"
                placeholder="Enter domain (e.g., example.com) or IP address"
                value={domain}
                onValueChange={setDomain}
                className="flex-1"
                startContent={<Icon icon="lucide:globe" className="text-default-400" />}
              />
              
              <Button
                color="primary"
                className="md:self-end"
                isLoading={isAssessing}
                onPress={runAssessment}
                startContent={!isAssessing && <Icon icon="lucide:shield" />}
              >
                Run Assessment
              </Button>
            </div>
            
            {isAssessing && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Assessment in progress...</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <Progress
                  value={progress}
                  color="primary"
                  aria-label="Assessment progress"
                  className="h-2"
                />
                <div className="flex gap-2 items-center text-xs text-foreground-500 animate-pulse">
                  <Icon icon="lucide:loader-2" className="animate-spin" />
                  <span>Scanning for vulnerabilities and security issues</span>
                </div>
              </div>
            )}
            
            {assessmentComplete && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row gap-6 items-center">
                  <div className="relative w-32 h-32">
                    <svg className="w-full h-full" viewBox="0 0 100 100">
                      <circle
                        className="text-default-200 stroke-current"
                        strokeWidth="10"
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                      ></circle>
                      <motion.circle
                        className={`text-${getScoreColor()}-500 stroke-current`}
                        strokeWidth="10"
                        strokeLinecap="round"
                        cx="50"
                        cy="50"
                        r="40"
                        fill="none"
                        initial={{ strokeDasharray: "251.2", strokeDashoffset: "251.2" }}
                        animate={{ strokeDashoffset: 251.2 - (securityScore / 100) * 251.2 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        style={{
                          transformOrigin: "center",
                          transform: "rotate(-90deg)",
                        }}
                      ></motion.circle>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className={`text-3xl font-bold text-${getScoreColor()}-500`}>{securityScore}</span>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-lg font-medium mb-2">Security Score: {securityScore}/100</h3>
                    <p className="text-sm text-foreground-600 mb-4">
                      {securityScore < 50 
                        ? "Critical security issues detected. Immediate action recommended." 
                        : securityScore < 75 
                        ? "Several security concerns identified. Remediation advised." 
                        : "Good security posture. Minor improvements suggested."}
                    </p>
                    
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="p-3 bg-success-100 dark:bg-success-900/20 rounded-medium">
                        <div className="text-xl font-bold text-success-600">{securityItems.filter(item => item.status === "secure").length}</div>
                        <div className="text-xs text-success-600">Secure</div>
                      </div>
                      <div className="p-3 bg-warning-100 dark:bg-warning-900/20 rounded-medium">
                        <div className="text-xl font-bold text-warning-600">{securityItems.filter(item => item.status === "warning").length}</div>
                        <div className="text-xs text-warning-600">Warnings</div>
                      </div>
                      <div className="p-3 bg-danger-100 dark:bg-danger-900/20 rounded-medium">
                        <div className="text-xl font-bold text-danger-600">{securityItems.filter(item => item.status === "critical").length}</div>
                        <div className="text-xs text-danger-600">Critical</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <Divider />
                
                <div>
                  <h3 className="text-lg font-medium mb-4">Detailed Findings</h3>
                  
                  <Accordion variant="splitted" className="p-0">
                    {securityItems.map((item) => (
                      <AccordionItem
                        key={item.id}
                        aria-label={item.name}
                        title={
                          <div className="flex items-center gap-2">
                            <Icon 
                              icon={getStatusIcon(item.status)} 
                              className={`text-${getStatusColor(item.status)}-500`} 
                            />
                            <span>{item.name}</span>
                            <Chip 
                              color={getStatusColor(item.status) as any} 
                              variant="flat"
                              size="sm"
                              className="ml-2"
                            >
                              {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                            </Chip>
                          </div>
                        }
                        subtitle={item.description}
                      >
                        <div className="px-2 py-4 space-y-4">
                          {item.details && (
                            <div className="text-sm text-foreground-600">
                              {item.details}
                            </div>
                          )}
                          
                          <div>
                            <h4 className="text-sm font-medium mb-2">Recommendations:</h4>
                            <ul className="space-y-1 text-sm">
                              {item.recommendations.map((rec, index) => (
                                <li key={index} className="flex items-start gap-2">
                                  <Icon 
                                    icon={item.status === "secure" ? "lucide:check" : "lucide:arrow-right"} 
                                    className={item.status === "secure" ? "text-success-500 mt-0.5" : "text-primary-500 mt-0.5"} 
                                    size={16}
                                  />
                                  <span>{rec}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div className="flex justify-end">
                            <Button
                              size="sm"
                              variant="flat"
                              color="primary"
                              endContent={<Icon icon="lucide:external-link" size={16} />}
                            >
                              Learn More
                            </Button>
                          </div>
                        </div>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </div>
            )}
          </CardBody>
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardBody>
              <h2 className="text-lg font-semibold mb-4">Assessment Types</h2>
              <div className="space-y-4">
                <div className="p-4 border border-default-200 rounded-medium hover:bg-content2 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500">
                      <Icon icon="lucide:globe" />
                    </div>
                    <h3 className="font-medium">Domain Security Scan</h3>
                  </div>
                  <p className="text-sm text-foreground-600">
                    Comprehensive analysis of domain security including SSL, DNS, and email configurations.
                  </p>
                </div>
                
                <div className="p-4 border border-default-200 rounded-medium hover:bg-content2 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500">
                      <Icon icon="lucide:wifi" />
                    </div>
                    <h3 className="font-medium">Network Vulnerability Scan</h3>
                  </div>
                  <p className="text-sm text-foreground-600">
                    Identifies open ports, services, and potential network vulnerabilities.
                  </p>
                </div>
                
                <div className="p-4 border border-default-200 rounded-medium hover:bg-content2 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500">
                      <Icon icon="lucide:code" />
                    </div>
                    <h3 className="font-medium">Web Application Assessment</h3>
                  </div>
                  <p className="text-sm text-foreground-600">
                    Evaluates web applications for common vulnerabilities like XSS, CSRF, and SQL injection.
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
          
          <Card>
            <CardBody>
              <h2 className="text-lg font-semibold mb-4">Recent Assessments</h2>
              
              <Table 
                aria-label="Recent assessments" 
                removeWrapper
                className="border border-default-200 rounded-medium overflow-hidden"
              >
                <TableHeader>
                  <TableColumn>DOMAIN</TableColumn>
                  <TableColumn>DATE</TableColumn>
                  <TableColumn>SCORE</TableColumn>
                  <TableColumn>ACTIONS</TableColumn>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>example.com</TableCell>
                    <TableCell>2023-06-15</TableCell>
                    <TableCell>
                      <Chip color="success" variant="flat" size="sm">85</Chip>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Tooltip content="View Report">
                          <Button size="sm" isIconOnly variant="light">
                            <Icon icon="lucide:file-text" size={16} />
                          </Button>
                        </Tooltip>
                        <Tooltip content="Compare">
                          <Button size="sm" isIconOnly variant="light">
                            <Icon icon="lucide:git-compare" size={16} />
                          </Button>
                        </Tooltip>
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>securesite.org</TableCell>
                    <TableCell>2023-05-22</TableCell>
                    <TableCell>
                      <Chip color="warning" variant="flat" size="sm">72</Chip>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Tooltip content="View Report">
                          <Button size="sm" isIconOnly variant="light">
                            <Icon icon="lucide:file-text" size={16} />
                          </Button>
                        </Tooltip>
                        <Tooltip content="Compare">
                          <Button size="sm" isIconOnly variant="light">
                            <Icon icon="lucide:git-compare" size={16} />
                          </Button>
                        </Tooltip>
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>vuln-test.net</TableCell>
                    <TableCell>2023-04-10</TableCell>
                    <TableCell>
                      <Chip color="danger" variant="flat" size="sm">45</Chip>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Tooltip content="View Report">
                          <Button size="sm" isIconOnly variant="light">
                            <Icon icon="lucide:file-text" size={16} />
                          </Button>
                        </Tooltip>
                        <Tooltip content="Compare">
                          <Button size="sm" isIconOnly variant="light">
                            <Icon icon="lucide:git-compare" size={16} />
                          </Button>
                        </Tooltip>
                      </div>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};