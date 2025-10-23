import React from "react";
import {
  Card,
  CardBody,
  Button,
  Progress,
  Divider,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Chip
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

export const DashboardOverview = () => {
  // Simulated data for the dashboard
  const securityScore = 78;
  const recentActivities = [
    { id: 1, action: "Password generated", time: "10 minutes ago", icon: "lucide:key" },
    { id: 2, action: "Note encrypted", time: "1 hour ago", icon: "lucide:lock" },
    { id: 3, action: "Hash generated", time: "3 hours ago", icon: "lucide:hash" },
    { id: 4, action: "File encrypted", time: "Yesterday", icon: "lucide:file-lock" },
  ];
  
  const toolUsage = [
    { name: "Password Generator", count: 24, icon: "lucide:key", color: "primary" },
    { name: "Encryption", count: 18, icon: "lucide:lock", color: "success" },
    { name: "Hashing", count: 15, icon: "lucide:hash", color: "secondary" },
    { name: "Hash Cracker", count: 7, icon: "lucide:unlock", color: "warning" },
    { name: "Smart Notepad", count: 12, icon: "lucide:file-text", color: "primary" },
  ];

  const getScoreColor = () => {
    if (securityScore < 50) return "danger";
    if (securityScore < 75) return "warning";
    return "success";
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  // Add new security metrics
  const securityMetrics = [
    { name: "Password Strength", score: 85, icon: "lucide:key", color: "success" },
    { name: "Encryption Usage", score: 92, icon: "lucide:lock", color: "success" },
    { name: "Hash Security", score: 78, icon: "lucide:hash", color: "warning" },
    { name: "Certificate Status", score: 65, icon: "lucide:certificate", color: "warning" },
    { name: "Network Security", score: 42, icon: "lucide:wifi", color: "danger" },
  ];
  
  // Add security vulnerabilities
  const vulnerabilities = [
    { id: 1, name: "Weak Password Policy", severity: "High", status: "Open", icon: "lucide:alert-triangle", color: "danger" },
    { id: 2, name: "Outdated Encryption Standards", severity: "Medium", status: "In Progress", icon: "lucide:alert-circle", color: "warning" },
    { id: 3, name: "Insecure Network Configuration", severity: "High", status: "Open", icon: "lucide:alert-triangle", color: "danger" },
    { id: 4, name: "Missing Security Certificates", severity: "Low", status: "Resolved", icon: "lucide:check-circle", color: "success" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Security Dashboard</h1>
        <p className="text-foreground-500 mt-1">
          Professional cybersecurity toolkit for assessment, training, and security operations
        </p>
      </div>

      {/* Security Overview Section */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Security Score Card */}
        <motion.div variants={item}>
          <Card className="h-full">
            <CardBody className="flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Security Score</h2>
                <Icon icon="lucide:shield" className={`text-${getScoreColor()}-500`} width={24} height={24} />
              </div>
              
              <div className="flex justify-center items-center my-6">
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
              </div>
              
              <div className="mt-auto">
                <Button 
                  color="primary" 
                  variant="flat"
                  fullWidth
                  startContent={<Icon icon="lucide:shield-check" />}
                >
                  Improve Security
                </Button>
              </div>
            </CardBody>
          </Card>
        </motion.div>

        {/* Recent Activity Card */}
        <motion.div variants={item}>
          <Card className="h-full">
            <CardBody>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Recent Activity</h2>
                <Button 
                  isIconOnly 
                  variant="light" 
                  size="sm"
                >
                  <Icon icon="lucide:more-horizontal" />
                </Button>
              </div>
              
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div className={`p-2 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500`}>
                      <Icon icon={activity.icon} width={18} height={18} />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{activity.action}</p>
                      <p className="text-xs text-foreground-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-4 pt-4 border-t border-divider">
                <Button 
                  variant="flat" 
                  color="primary"
                  size="sm"
                  fullWidth
                  endContent={<Icon icon="lucide:arrow-right" />}
                >
                  View All Activity
                </Button>
              </div>
            </CardBody>
          </Card>
        </motion.div>

        {/* Tool Usage Card */}
        <motion.div variants={item}>
          <Card className="h-full">
            <CardBody>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Tool Usage</h2>
                <Button 
                  isIconOnly 
                  variant="light" 
                  size="sm"
                >
                  <Icon icon="lucide:bar-chart" />
                </Button>
              </div>
              
              <div className="space-y-4">
                {toolUsage.map((tool) => (
                  <div key={tool.name} className="space-y-1">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Icon icon={tool.icon} className={`text-${tool.color}-500`} />
                        <span className="text-sm">{tool.name}</span>
                      </div>
                      <span className="text-xs font-medium">{tool.count} uses</span>
                    </div>
                    <Progress 
                      value={tool.count} 
                      maxValue={30}
                      color={tool.color as any}
                      size="sm"
                      className="h-1"
                    />
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </motion.div>

        {/* New Security Status Card */}
        <motion.div variants={item} className="lg:col-span-3">
          <Card>
            <CardBody>
              <h2 className="text-lg font-semibold mb-4">Security Posture Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {securityMetrics.map((metric) => (
                  <div key={metric.name} className="bg-content2 p-4 rounded-medium">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{metric.name}</span>
                      <Icon icon={metric.icon} className={`text-${metric.color}-500`} />
                    </div>
                    <div className="flex items-end gap-2">
                      <span className={`text-2xl font-bold text-${metric.color}-500`}>{metric.score}</span>
                      <span className="text-xs text-foreground-500">/100</span>
                    </div>
                    <Progress 
                      value={metric.score} 
                      color={metric.color as any}
                      size="sm"
                      className="h-1 mt-2"
                    />
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </motion.div>
      </motion.div>

      {/* Vulnerabilities Section */}
      <motion.div variants={item}>
        <Card>
          <CardBody>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Security Vulnerabilities</h2>
              <Button
                size="sm"
                color="primary"
                variant="flat"
                startContent={<Icon icon="lucide:plus" />}
              >
                Add Assessment
              </Button>
            </div>
            
            <Table 
              aria-label="Security vulnerabilities" 
              removeWrapper
              className="border border-default-200 rounded-medium overflow-hidden"
            >
              <TableHeader>
                <TableColumn>ISSUE</TableColumn>
                <TableColumn>SEVERITY</TableColumn>
                <TableColumn>STATUS</TableColumn>
                <TableColumn>ACTIONS</TableColumn>
              </TableHeader>
              <TableBody>
                {vulnerabilities.map((vuln) => (
                  <TableRow key={vuln.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Icon icon={vuln.icon} className={`text-${vuln.color}-500`} />
                        <span>{vuln.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        color={vuln.severity === "High" ? "danger" : vuln.severity === "Medium" ? "warning" : "success"} 
                        variant="flat"
                        size="sm"
                      >
                        {vuln.severity}
                      </Chip>
                    </TableCell>
                    <TableCell>
                      <Chip 
                        color={vuln.status === "Open" ? "danger" : vuln.status === "In Progress" ? "warning" : "success"} 
                        variant="flat"
                        size="sm"
                      >
                        {vuln.status}
                      </Chip>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button size="sm" variant="flat" isIconOnly>
                          <Icon icon="lucide:eye" width={16} height={16} />
                        </Button>
                        <Button size="sm" variant="flat" isIconOnly>
                          <Icon icon="lucide:edit" width={16} height={16} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardBody>
        </Card>
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={item}>
        <Card>
          <CardBody>
            <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <Button
                color="primary"
                variant="flat"
                className="h-auto py-4 flex flex-col gap-2"
                startContent={
                  <div className="w-full flex justify-center">
                    <Icon icon="lucide:key" width={24} height={24} />
                  </div>
                }
              >
                <span>Generate Password</span>
              </Button>
              
              <Button
                color="success"
                variant="flat"
                className="h-auto py-4 flex flex-col gap-2"
                startContent={
                  <div className="w-full flex justify-center">
                    <Icon icon="lucide:lock" width={24} height={24} />
                  </div>
                }
              >
                <span>Encrypt File</span>
              </Button>
              
              <Button
                color="secondary"
                variant="flat"
                className="h-auto py-4 flex flex-col gap-2"
                startContent={
                  <div className="w-full flex justify-center">
                    <Icon icon="lucide:hash" width={24} height={24} />
                  </div>
                }
              >
                <span>Generate Hash</span>
              </Button>
              
              <Button
                color="warning"
                variant="flat"
                className="h-auto py-4 flex flex-col gap-2"
                startContent={
                  <div className="w-full flex justify-center">
                    <Icon icon="lucide:unlock" width={24} height={24} />
                  </div>
                }
              >
                <span>Crack Hash</span>
              </Button>
              
              <Button
                color="primary"
                variant="flat"
                className="h-auto py-4 flex flex-col gap-2"
                startContent={
                  <div className="w-full flex justify-center">
                    <Icon icon="lucide:file-text" width={24} height={24} />
                  </div>
                }
              >
                <span>New Note</span>
              </Button>
            </div>
          </CardBody>
        </Card>
      </motion.div>

      {/* Security Tips */}
      <motion.div variants={item}>
        <Card>
          <CardBody>
            <h2 className="text-lg font-semibold mb-4">Security Tips</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <div className="p-2 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500 h-fit">
                  <Icon icon="lucide:shield" width={20} height={20} />
                </div>
                <div>
                  <h3 className="text-sm font-medium mb-1">Use Strong, Unique Passwords</h3>
                  <p className="text-xs text-foreground-500">
                    Create complex passwords with a mix of characters, numbers, and symbols. Never reuse passwords across different accounts.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-3">
                <div className="p-2 rounded-full bg-success-100 dark:bg-success-900/20 text-success-500 h-fit">
                  <Icon icon="lucide:lock" width={20} height={20} />
                </div>
                <div>
                  <h3 className="text-sm font-medium mb-1">Enable Two-Factor Authentication</h3>
                  <p className="text-xs text-foreground-500">
                    Add an extra layer of security to your accounts by requiring a second form of verification.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-3">
                <div className="p-2 rounded-full bg-warning-100 dark:bg-warning-900/20 text-warning-500 h-fit">
                  <Icon icon="lucide:wifi" width={20} height={20} />
                </div>
                <div>
                  <h3 className="text-sm font-medium mb-1">Be Cautious on Public Wi-Fi</h3>
                  <p className="text-xs text-foreground-500">
                    Avoid accessing sensitive information when connected to public networks. Use a VPN for additional protection.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-3">
                <div className="p-2 rounded-full bg-danger-100 dark:bg-danger-900/20 text-danger-500 h-fit">
                  <Icon icon="lucide:mail" width={20} height={20} />
                </div>
                <div>
                  <h3 className="text-sm font-medium mb-1">Beware of Phishing Attempts</h3>
                  <p className="text-xs text-foreground-500">
                    Be skeptical of unexpected emails or messages asking for personal information or containing suspicious links.
                  </p>
                </div>
              </div>
            </div>
          </CardBody>
        </Card>
      </motion.div>

      {/* Learning Progress Section */}
      <motion.div variants={item}>
        <Card>
          <CardBody>
            <h2 className="text-lg font-semibold mb-4">Security Training Progress</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Encryption Fundamentals</span>
                  <span className="text-xs font-medium">75% Complete</span>
                </div>
                <Progress value={75} color="primary" className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Network Security</span>
                  <span className="text-xs font-medium">40% Complete</span>
                </div>
                <Progress value={40} color="primary" className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Security Best Practices</span>
                  <span className="text-xs font-medium">90% Complete</span>
                </div>
                <Progress value={90} color="primary" className="h-2" />
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <Button
                color="primary"
                variant="flat"
                size="sm"
                endContent={<Icon icon="lucide:external-link" />}
              >
                Continue Learning
              </Button>
            </div>
          </CardBody>
        </Card>
      </motion.div>
    </div>
  );
};