import React from "react";
import { 
  Card, 
  CardBody, 
  Button, 
  Input, 
  Tabs, 
  Tab,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  Tooltip,
  Textarea,
  Divider
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

interface Certificate {
  id: string;
  name: string;
  issuer: string;
  validFrom: Date;
  validTo: Date;
  status: "valid" | "expiring" | "expired" | "revoked";
  type: "ssl" | "code-signing" | "client" | "ca";
  fingerprint: string;
}

export const CertificateManager = () => {
  const [activeTab, setActiveTab] = React.useState("certificates");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [showUploadForm, setShowUploadForm] = React.useState(false);
  const [certificateText, setCertificateText] = React.useState("");
  const [privateKeyText, setPrivateKeyText] = React.useState("");
  const [certificateName, setCertificateName] = React.useState("");
  const [certificatePassword, setCertificatePassword] = React.useState("");
  
  const certificates: Certificate[] = [
    {
      id: "cert-1",
      name: "example.com",
      issuer: "Let's Encrypt Authority X3",
      validFrom: new Date("2023-01-15"),
      validTo: new Date("2023-04-15"),
      status: "expired",
      type: "ssl",
      fingerprint: "5F:3F:7A:C2:56:9F:50:A4:66:76:47:C6:A1:B4:A3:6A:09:C7:33:24"
    },
    {
      id: "cert-2",
      name: "secure.example.com",
      issuer: "DigiCert SHA2 Secure Server CA",
      validFrom: new Date("2023-03-10"),
      validTo: new Date("2024-03-10"),
      status: "valid",
      type: "ssl",
      fingerprint: "1A:2B:3C:4D:5E:6F:7G:8H:9I:0J:1K:2L:3M:4N:5O:6P:7Q:8R:9S"
    },
    {
      id: "cert-3",
      name: "api.example.com",
      issuer: "DigiCert SHA2 Secure Server CA",
      validFrom: new Date("2023-02-20"),
      validTo: new Date(new Date().setDate(new Date().getDate() + 20)), // 20 days from now
      status: "expiring",
      type: "ssl",
      fingerprint: "9S:8R:7Q:6P:5O:4N:3M:2L:1K:0J:9I:8H:7G:6F:5E:4D:3C:2B:1A"
    },
    {
      id: "cert-4",
      name: "Code Signing Certificate",
      issuer: "Sectigo Code Signing CA",
      validFrom: new Date("2022-11-05"),
      validTo: new Date("2023-11-05"),
      status: "valid",
      type: "code-signing",
      fingerprint: "A1:B2:C3:D4:E5:F6:G7:H8:I9:J0:K1:L2:M3:N4:O5:P6:Q7:R8:S9"
    },
    {
      id: "cert-5",
      name: "Client Authentication",
      issuer: "Internal CA",
      validFrom: new Date("2022-12-15"),
      validTo: new Date("2023-12-15"),
      status: "valid",
      type: "client",
      fingerprint: "Z9:Y8:X7:W6:V5:U4:T3:S2:R1:Q0:P9:O8:N7:M6:L5:K4:J3:I2:H1"
    },
    {
      id: "cert-6",
      name: "Internal Root CA",
      issuer: "Self-signed",
      validFrom: new Date("2020-01-01"),
      validTo: new Date("2030-01-01"),
      status: "valid",
      type: "ca",
      fingerprint: "0A:1B:2C:3D:4E:5F:6G:7H:8I:9J:0K:1L:2M:3N:4O:5P:6Q:7R:8S"
    }
  ];
  
  const filteredCertificates = certificates.filter(cert => 
    cert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cert.issuer.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case "valid": return "success";
      case "expiring": return "warning";
      case "expired": return "danger";
      case "revoked": return "danger";
      default: return "default";
    }
  };
  
  const getTypeColor = (type: string) => {
    switch (type) {
      case "ssl": return "primary";
      case "code-signing": return "secondary";
      case "client": return "success";
      case "ca": return "warning";
      default: return "default";
    }
  };
  
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString();
  };
  
  const getDaysRemaining = (validTo: Date) => {
    const today = new Date();
    const diffTime = new Date(validTo).getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };
  
  const handleUploadCertificate = () => {
    // In a real application, this would validate and process the certificate
    alert("Certificate upload functionality would be implemented here");
    setShowUploadForm(false);
    setCertificateText("");
    setPrivateKeyText("");
    setCertificateName("");
    setCertificatePassword("");
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Certificate Manager</h1>
          <p className="text-foreground-500 mt-1">
            Manage, monitor, and deploy digital certificates for secure communications
          </p>
        </div>
      </div>
      
      <div className="space-y-6">
        <Card>
          <CardBody className="p-0">
            <Tabs 
              aria-label="Certificate options" 
              selectedKey={activeTab}
              onSelectionChange={(key) => setActiveTab(key as string)}
              color="primary"
              variant="underlined"
              classNames={{
                tabList: "p-0 px-4 pt-4",
                cursor: "w-full",
                tab: "h-12",
                panel: "p-4 pt-2"
              }}
            >
              <Tab 
                key="certificates" 
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:certificate" />
                    <span>Certificates</span>
                  </div>
                }
              >
                <div className="pt-4 space-y-4">
                  <div className="flex flex-col md:flex-row gap-4">
                    <Input
                      placeholder="Search certificates..."
                      value={searchQuery}
                      onValueChange={setSearchQuery}
                      startContent={<Icon icon="lucide:search" />}
                      className="flex-1"
                    />
                    
                    <Button
                      color="primary"
                      onPress={() => setShowUploadForm(true)}
                      startContent={<Icon icon="lucide:upload" />}
                    >
                      Upload Certificate
                    </Button>
                  </div>
                  
                  {showUploadForm && (
                    <Card className="mt-4 border border-primary-200">
                      <CardBody>
                        <h3 className="text-lg font-medium mb-4">Upload Certificate</h3>
                        
                        <div className="space-y-4">
                          <Input
                            label="Certificate Name"
                            placeholder="e.g., example.com"
                            value={certificateName}
                            onValueChange={setCertificateName}
                          />
                          
                          <Textarea
                            label="Certificate (PEM format)"
                            placeholder="-----BEGIN CERTIFICATE-----&#10;...&#10;-----END CERTIFICATE-----"
                            value={certificateText}
                            onValueChange={setCertificateText}
                            minRows={5}
                          />
                          
                          <Textarea
                            label="Private Key (optional)"
                            placeholder="-----BEGIN PRIVATE KEY-----&#10;...&#10;-----END PRIVATE KEY-----"
                            value={privateKeyText}
                            onValueChange={setPrivateKeyText}
                            minRows={5}
                          />
                          
                          <Input
                            type="password"
                            label="Password (if key is encrypted)"
                            value={certificatePassword}
                            onValueChange={setCertificatePassword}
                          />
                          
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="flat"
                              onPress={() => setShowUploadForm(false)}
                            >
                              Cancel
                            </Button>
                            
                            <Button
                              color="primary"
                              onPress={handleUploadCertificate}
                              startContent={<Icon icon="lucide:upload" />}
                            >
                              Upload
                            </Button>
                          </div>
                        </div>
                      </CardBody>
                    </Card>
                  )}
                  
                  <Table 
                    aria-label="Certificates" 
                    removeWrapper
                    className="border border-default-200 rounded-medium overflow-hidden"
                  >
                    <TableHeader>
                      <TableColumn>NAME</TableColumn>
                      <TableColumn>ISSUER</TableColumn>
                      <TableColumn>VALIDITY</TableColumn>
                      <TableColumn>STATUS</TableColumn>
                      <TableColumn>TYPE</TableColumn>
                      <TableColumn>ACTIONS</TableColumn>
                    </TableHeader>
                    <TableBody>
                      {filteredCertificates.map((cert) => (
                        <TableRow key={cert.id}>
                          <TableCell>{cert.name}</TableCell>
                          <TableCell>{cert.issuer}</TableCell>
                          <TableCell>
                            <div className="text-xs">
                              <div>From: {formatDate(cert.validFrom)}</div>
                              <div>To: {formatDate(cert.validTo)}</div>
                              {cert.status !== "expired" && (
                                <div className={`text-${getStatusColor(cert.status)}-500 font-medium mt-1`}>
                                  {getDaysRemaining(cert.validTo)} days remaining
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Chip 
                              color={getStatusColor(cert.status) as any} 
                              variant="flat"
                              size="sm"
                            >
                              {cert.status.charAt(0).toUpperCase() + cert.status.slice(1)}
                            </Chip>
                          </TableCell>
                          <TableCell>
                            <Chip 
                              color={getTypeColor(cert.type) as any} 
                              variant="flat"
                              size="sm"
                            >
                              {cert.type.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ")}
                            </Chip>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Tooltip content="View Details">
                                <Button size="sm" isIconOnly variant="light">
                                  <Icon icon="lucide:eye" width={16} height={16} />
                                </Button>
                              </Tooltip>
                              <Tooltip content="Download">
                                <Button size="sm" isIconOnly variant="light">
                                  <Icon icon="lucide:download" width={16} height={16} />
                                </Button>
                              </Tooltip>
                              <Tooltip content="Renew">
                                <Button
                                  size="sm"
                                  isIconOnly
                                  variant="light"
                                  isDisabled={cert.status === "valid" && getDaysRemaining(cert.validTo) > 30}
                                >
                                  <Icon icon="lucide:refresh-cw" width={16} height={16} />
                                </Button>
                              </Tooltip>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Tab>
              
              <Tab 
                key="ca" 
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:shield" />
                    <span>Certificate Authorities</span>
                  </div>
                }
              >
                <div className="pt-4 space-y-4">
                  <div className="flex flex-col md:flex-row gap-4">
                    <Input
                      placeholder="Search CAs..."
                      startContent={<Icon icon="lucide:search" />}
                      className="flex-1"
                    />
                    
                    <Button
                      color="primary"
                      startContent={<Icon icon="lucide:plus" />}
                    >
                      Create CA
                    </Button>
                  </div>
                  
                  <Table 
                    aria-label="Certificate Authorities" 
                    removeWrapper
                    className="border border-default-200 rounded-medium overflow-hidden"
                  >
                    <TableHeader>
                      <TableColumn>NAME</TableColumn>
                      <TableColumn>TYPE</TableColumn>
                      <TableColumn>VALIDITY</TableColumn>
                      <TableColumn>CERTIFICATES ISSUED</TableColumn>
                      <TableColumn>ACTIONS</TableColumn>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>Internal Root CA</TableCell>
                        <TableCell>
                          <Chip color="warning" variant="flat" size="sm">Root CA</Chip>
                        </TableCell>
                        <TableCell>
                          <div className="text-xs">
                            <div>From: 01/01/2020</div>
                            <div>To: 01/01/2030</div>
                            <div className="text-success-500 font-medium mt-1">
                              2557 days remaining
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>5</TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Tooltip content="View Details">
                              <Button size="sm" isIconOnly variant="light">
                                <Icon icon="lucide:eye" width={16} height={16} />
                              </Button>
                            </Tooltip>
                            <Tooltip content="Issue Certificate">
                              <Button size="sm" isIconOnly variant="light">
                                <Icon icon="lucide:plus" width={16} height={16} />
                              </Button>
                            </Tooltip>
                            <Tooltip content="Manage CRL">
                              <Button size="sm" isIconOnly variant="light">
                                <Icon icon="lucide:list" width={16} height={16} />
                              </Button>
                            </Tooltip>
                          </div>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Internal Intermediate CA</TableCell>
                        <TableCell>
                          <Chip color="primary" variant="flat" size="sm">Intermediate CA</Chip>
                        </TableCell>
                        <TableCell>
                          <div className="text-xs">
                            <div>From: 01/01/2022</div>
                            <div>To: 01/01/2027</div>
                            <div className="text-success-500 font-medium mt-1">
                              1292 days remaining
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>12</TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Tooltip content="View Details">
                              <Button size="sm" isIconOnly variant="light">
                                <Icon icon="lucide:eye" width={16} height={16} />
                              </Button>
                            </Tooltip>
                            <Tooltip content="Issue Certificate">
                              <Button size="sm" isIconOnly variant="light">
                                <Icon icon="lucide:plus" width={16} height={16} />
                              </Button>
                            </Tooltip>
                            <Tooltip content="Manage CRL">
                              <Button size="sm" isIconOnly variant="light">
                                <Icon icon="lucide:list" width={16} height={16} />
                              </Button>
                            </Tooltip>
                          </div>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </Tab>
              
              <Tab 
                key="requests" 
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:file-plus" />
                    <span>Certificate Requests</span>
                  </div>
                }
              >
                <div className="pt-4 space-y-4">
                  <div className="flex flex-col md:flex-row gap-4">
                    <Input
                      placeholder="Search requests..."
                      startContent={<Icon icon="lucide:search" />}
                      className="flex-1"
                    />
                    
                    <Button
                      color="primary"
                      startContent={<Icon icon="lucide:plus" />}
                    >
                      New Request
                    </Button>
                  </div>
                  
                  <Table 
                    aria-label="Certificate Requests" 
                    removeWrapper
                    className="border border-default-200 rounded-medium overflow-hidden"
                  >
                    <TableHeader>
                      <TableColumn>SUBJECT</TableColumn>
                      <TableColumn>REQUESTED BY</TableColumn>
                      <TableColumn>DATE</TableColumn>
                      <TableColumn>STATUS</TableColumn>
                      <TableColumn>ACTIONS</TableColumn>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>api.example.com</TableCell>
                        <TableCell>John Smith</TableCell>
                        <TableCell>06/01/2023</TableCell>
                        <TableCell>
                          <Chip color="warning" variant="flat" size="sm">Pending</Chip>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Tooltip content="View Details">
                              <Button size="sm" isIconOnly variant="light">
                                <Icon icon="lucide:eye" width={16} height={16} />
                              </Button>
                            </Tooltip>
                            <Tooltip content="Approve">
                              <Button size="sm" isIconOnly variant="light" color="success">
                                <Icon icon="lucide:check" width={16} height={16} />
                              </Button>
                            </Tooltip>
                            <Tooltip content="Reject">
                              <Button size="sm" isIconOnly variant="light" color="danger">
                                <Icon icon="lucide:x" width={16} height={16} />
                              </Button>
                            </Tooltip>
                          </div>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>dev.example.com</TableCell>
                        <TableCell>Sarah Johnson</TableCell>
                        <TableCell>05/28/2023</TableCell>
                        <TableCell>
                          <Chip color="success" variant="flat" size="sm">Approved</Chip>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Tooltip content="View Details">
                              <Button size="sm" isIconOnly variant="light">
                                <Icon icon="lucide:eye" width={16} height={16} />
                              </Button>
                            </Tooltip>
                            <Tooltip content="Download Certificate">
                              <Button size="sm" isIconOnly variant="light">
                                <Icon icon="lucide:download" width={16} height={16} />
                              </Button>
                            </Tooltip>
                          </div>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>test.example.com</TableCell>
                        <TableCell>Michael Brown</TableCell>
                        <TableCell>05/15/2023</TableCell>
                        <TableCell>
                          <Chip color="danger" variant="flat" size="sm">Rejected</Chip>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Tooltip content="View Details">
                              <Button size="sm" isIconOnly variant="light">
                                <Icon icon="lucide:eye" width={16} height={16} />
                              </Button>
                            </Tooltip>
                          </div>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </Tab>
            </Tabs>
          </CardBody>
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardBody>
              <h2 className="text-lg font-semibold mb-4">Certificate Status</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-success-100 dark:bg-success-900/20 rounded-medium text-center">
                  <div className="text-2xl font-bold text-success-600">3</div>
                  <div className="text-sm text-success-600">Valid</div>
                </div>
                
                <div className="p-4 bg-warning-100 dark:bg-warning-900/20 rounded-medium text-center">
                  <div className="text-2xl font-bold text-warning-600">1</div>
                  <div className="text-sm text-warning-600">Expiring Soon</div>
                </div>
                
                <div className="p-4 bg-danger-100 dark:bg-danger-900/20 rounded-medium text-center">
                  <div className="text-2xl font-bold text-danger-600">1</div>
                  <div className="text-sm text-danger-600">Expired</div>
                </div>
                
                <div className="p-4 bg-danger-100 dark:bg-danger-900/20 rounded-medium text-center">
                  <div className="text-2xl font-bold text-danger-600">0</div>
                  <div className="text-sm text-danger-600">Revoked</div>
                </div>
              </div>
            </CardBody>
          </Card>
          
          <Card>
            <CardBody>
              <h2 className="text-lg font-semibold mb-4">Expiring Certificates</h2>
              <div className="space-y-3">
                <div className="p-3 border border-warning-200 bg-warning-50 dark:bg-warning-900/10 rounded-medium">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm font-medium">api.example.com</h3>
                      <p className="text-xs text-foreground-500">Expires in 20 days</p>
                    </div>
                    <Button size="sm" color="warning" variant="flat">Renew</Button>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 text-center text-sm text-foreground-500">
                No other certificates expiring in the next 30 days
              </div>
            </CardBody>
          </Card>
          
          <Card>
            <CardBody>
              <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-2">
                <Button
                  fullWidth
                  variant="flat"
                  color="primary"
                  className="justify-start"
                  startContent={<Icon icon="lucide:plus" />}
                >
                  Generate CSR
                </Button>
                
                <Button
                  fullWidth
                  variant="flat"
                  color="primary"
                  className="justify-start"
                  startContent={<Icon icon="lucide:upload" />}
                >
                  Import Certificate
                </Button>
                
                <Button
                  fullWidth
                  variant="flat"
                  color="primary"
                  className="justify-start"
                  startContent={<Icon icon="lucide:refresh-cw" />}
                >
                  Bulk Renew
                </Button>
                
                <Button
                  fullWidth
                  variant="flat"
                  color="primary"
                  className="justify-start"
                  startContent={<Icon icon="lucide:download" />}
                >
                  Export All Certificates
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>
        
        <Card>
          <CardBody>
            <h2 className="text-lg font-semibold mb-4">Certificate Management Guide</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-md font-medium mb-3">Best Practices</h3>
                <ul className="space-y-2 text-sm text-foreground-600">
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:check" className="text-success-500 mt-0.5" />
                    <span>Renew certificates at least 30 days before expiration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:check" className="text-success-500 mt-0.5" />
                    <span>Use strong private key encryption (minimum 2048 bits for RSA)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:check" className="text-success-500 mt-0.5" />
                    <span>Implement automated certificate monitoring</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:check" className="text-success-500 mt-0.5" />
                    <span>Store private keys securely with appropriate access controls</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Icon icon="lucide:check" className="text-success-500 mt-0.5" />
                    <span>Maintain an up-to-date certificate inventory</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-md font-medium mb-3">Common Issues</h3>
                <div className="space-y-3">
                  <div className="p-3 border border-default-200 rounded-medium">
                    <h4 className="text-sm font-medium mb-1">Certificate Chain Issues</h4>
                    <p className="text-xs text-foreground-600">
                      Ensure the complete certificate chain is properly installed on servers to avoid trust errors.
                    </p>
                  </div>
                  
                  <div className="p-3 border border-default-200 rounded-medium">
                    <h4 className="text-sm font-medium mb-1">Name Mismatch</h4>
                    <p className="text-xs text-foreground-600">
                      Verify that the certificate's Common Name (CN) or Subject Alternative Names (SANs) match the domain being secured.
                    </p>
                  </div>
                  
                  <div className="p-3 border border-default-200 rounded-medium">
                    <h4 className="text-sm font-medium mb-1">Unexpected Expirations</h4>
                    <p className="text-xs text-foreground-600">
                      Implement automated monitoring and alerts to prevent unexpected certificate expirations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <Divider className="my-6" />
            
            <div>
              <h3 className="text-md font-medium mb-3">Certificate Lifecycle</h3>
              <div className="relative">
                <div className="flex justify-between mb-2">
                  <div className="text-center w-1/5">
                    <div className="p-2 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500 mx-auto w-10 h-10 flex items-center justify-center">
                      <Icon icon="lucide:file-plus" />
                    </div>
                    <p className="text-xs mt-1">Request</p>
                  </div>
                  <div className="text-center w-1/5">
                    <div className="p-2 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500 mx-auto w-10 h-10 flex items-center justify-center">
                      <Icon icon="lucide:check" />
                    </div>
                    <p className="text-xs mt-1">Issue</p>
                  </div>
                  <div className="text-center w-1/5">
                    <div className="p-2 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500 mx-auto w-10 h-10 flex items-center justify-center">
                      <Icon icon="lucide:upload" />
                    </div>
                    <p className="text-xs mt-1">Install</p>
                  </div>
                  <div className="text-center w-1/5">
                    <div className="p-2 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500 mx-auto w-10 h-10 flex items-center justify-center">
                      <Icon icon="lucide:shield" />
                    </div>
                    <p className="text-xs mt-1">Monitor</p>
                  </div>
                  <div className="text-center w-1/5">
                    <div className="p-2 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500 mx-auto w-10 h-10 flex items-center justify-center">
                      <Icon icon="lucide:refresh-cw" />
                    </div>
                    <p className="text-xs mt-1">Renew</p>
                  </div>
                </div>
                <div className="absolute top-5 left-[10%] right-[10%] h-0.5 bg-primary-100 dark:bg-primary-900/20 z-0"></div>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};