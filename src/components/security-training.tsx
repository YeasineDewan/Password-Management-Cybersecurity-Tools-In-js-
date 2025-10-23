import React from "react";
import { 
  Card, 
  CardBody, 
  Button, 
  Progress,
  Tabs,
  Tab,
  Accordion,
  AccordionItem,
  Chip,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Tooltip
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

interface Course {
  id: string;
  title: string;
  description: string;
  level: "beginner" | "intermediate" | "advanced";
  duration: string;
  modules: number;
  progress: number;
  category: string;
  image: string;
}

interface Certification {
  id: string;
  name: string;
  organization: string;
  level: "beginner" | "intermediate" | "advanced" | "expert";
  description: string;
  prerequisites?: string[];
}

export const SecurityTraining = () => {
  const [activeTab, setActiveTab] = React.useState("courses");
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all");
  const [selectedLevel, setSelectedLevel] = React.useState<string>("all");
  
  const courses: Course[] = [
    {
      id: "sec-101",
      title: "Cybersecurity Fundamentals",
      description: "Introduction to key cybersecurity concepts, threats, and basic defense mechanisms.",
      level: "beginner",
      duration: "4 hours",
      modules: 5,
      progress: 100,
      category: "fundamentals",
      image: "https://img.heroui.chat/image/ai?w=400&h=225&u=sec101"
    },
    {
      id: "crypto-201",
      title: "Applied Cryptography",
      description: "Practical applications of cryptographic algorithms and protocols in security systems.",
      level: "intermediate",
      duration: "6 hours",
      modules: 8,
      progress: 75,
      category: "cryptography",
      image: "https://img.heroui.chat/image/ai?w=400&h=225&u=crypto201"
    },
    {
      id: "net-301",
      title: "Network Security",
      description: "Securing network infrastructure, protocols, and services against common attacks.",
      level: "intermediate",
      duration: "8 hours",
      modules: 10,
      progress: 40,
      category: "network",
      image: "https://img.heroui.chat/image/ai?w=400&h=225&u=net301"
    },
    {
      id: "web-201",
      title: "Web Application Security",
      description: "Identifying and mitigating common web application vulnerabilities and attacks.",
      level: "intermediate",
      duration: "7 hours",
      modules: 9,
      progress: 20,
      category: "application",
      image: "https://img.heroui.chat/image/ai?w=400&h=225&u=web201"
    },
    {
      id: "for-401",
      title: "Digital Forensics",
      description: "Techniques and tools for digital evidence collection, analysis, and reporting.",
      level: "advanced",
      duration: "10 hours",
      modules: 12,
      progress: 0,
      category: "forensics",
      image: "https://img.heroui.chat/image/ai?w=400&h=225&u=for401"
    },
    {
      id: "pen-401",
      title: "Ethical Hacking",
      description: "Methodologies and tools for conducting authorized security assessments.",
      level: "advanced",
      duration: "12 hours",
      modules: 15,
      progress: 0,
      category: "pentesting",
      image: "https://img.heroui.chat/image/ai?w=400&h=225&u=pen401"
    }
  ];
  
  const certifications: Certification[] = [
    {
      id: "sec-plus",
      name: "Security+",
      organization: "CompTIA",
      level: "beginner",
      description: "Establishes the core knowledge required of any cybersecurity role and provides a springboard to intermediate-level cybersecurity jobs."
    },
    {
      id: "cissp",
      name: "Certified Information Systems Security Professional (CISSP)",
      organization: "ISC²",
      level: "advanced",
      description: "Proves you have what it takes to effectively design, implement and manage a best-in-class cybersecurity program.",
      prerequisites: ["5 years of experience in at least 2 of the 8 CISSP domains"]
    },
    {
      id: "ceh",
      name: "Certified Ethical Hacker (CEH)",
      organization: "EC-Council",
      level: "intermediate",
      description: "Demonstrates knowledge of penetration testing, hacking tools, and methodologies used by ethical hackers."
    },
    {
      id: "oscp",
      name: "Offensive Security Certified Professional (OSCP)",
      organization: "Offensive Security",
      level: "advanced",
      description: "Hands-on penetration testing certification that requires passing a 24-hour practical exam."
    },
    {
      id: "cism",
      name: "Certified Information Security Manager (CISM)",
      organization: "ISACA",
      level: "advanced",
      description: "Promotes international security practices and recognizes the individual who manages, designs, and oversees an enterprise's information security."
    },
    {
      id: "ccsp",
      name: "Certified Cloud Security Professional (CCSP)",
      organization: "ISC²",
      level: "intermediate",
      description: "Demonstrates expertise in cloud security architecture, design, operations, and service orchestration."
    }
  ];
  
  const categories = [
    { id: "all", name: "All Categories" },
    { id: "fundamentals", name: "Fundamentals" },
    { id: "cryptography", name: "Cryptography" },
    { id: "network", name: "Network Security" },
    { id: "application", name: "Application Security" },
    { id: "forensics", name: "Digital Forensics" },
    { id: "pentesting", name: "Penetration Testing" }
  ];
  
  const levels = [
    { id: "all", name: "All Levels" },
    { id: "beginner", name: "Beginner" },
    { id: "intermediate", name: "Intermediate" },
    { id: "advanced", name: "Advanced" },
    { id: "expert", name: "Expert" }
  ];
  
  const filteredCourses = courses.filter(course => {
    if (selectedCategory !== "all" && course.category !== selectedCategory) return false;
    if (selectedLevel !== "all" && course.level !== selectedLevel) return false;
    return true;
  });
  
  const filteredCertifications = certifications.filter(cert => {
    if (selectedLevel !== "all" && cert.level !== selectedLevel) return false;
    return true;
  });
  
  const getLevelColor = (level: string) => {
    switch (level) {
      case "beginner": return "success";
      case "intermediate": return "primary";
      case "advanced": return "warning";
      case "expert": return "danger";
      default: return "default";
    }
  };
  
  const getProgressColor = (progress: number) => {
    if (progress === 0) return "default";
    if (progress < 30) return "danger";
    if (progress < 70) return "warning";
    if (progress < 100) return "primary";
    return "success";
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Security Training</h1>
          <p className="text-foreground-500 mt-1">
            Comprehensive cybersecurity training courses and certification paths
          </p>
        </div>
      </div>
      
      <div className="space-y-6">
        <Card>
          <CardBody className="p-0">
            <Tabs 
              aria-label="Training options" 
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
                key="courses" 
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:book-open" />
                    <span>Training Courses</span>
                  </div>
                }
              >
                <div className="pt-4 space-y-6">
                  <div className="flex flex-col md:flex-row gap-4">
                    <Select
                      label="Category"
                      selectedKeys={[selectedCategory]}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="md:w-1/3"
                    >
                      {categories.map(category => (
                        <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
                      ))}
                    </Select>
                    
                    <Select
                      label="Level"
                      selectedKeys={[selectedLevel]}
                      onChange={(e) => setSelectedLevel(e.target.value)}
                      className="md:w-1/3"
                    >
                      {levels.map(level => (
                        <SelectItem key={level.id} value={level.id}>{level.name}</SelectItem>
                      ))}
                    </Select>
                    
                    <div className="md:w-1/3 flex items-end">
                      <Button
                        variant="flat"
                        color="primary"
                        className="w-full"
                        startContent={<Icon icon="lucide:filter" />}
                        onPress={() => {
                          setSelectedCategory("all");
                          setSelectedLevel("all");
                        }}
                      >
                        Reset Filters
                      </Button>
                    </div>
                  </div>
                  
                  {filteredCourses.length === 0 ? (
                    <div className="text-center py-12">
                      <Icon icon="lucide:search" className="mx-auto text-foreground-300" width={48} height={48} />
                      <p className="mt-2 text-foreground-500">
                        No courses match your filters. Try adjusting your criteria.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredCourses.map(course => (
                        <Card key={course.id} isPressable className="overflow-hidden">
                          <CardBody className="p-0">
                            <div className="relative h-40 overflow-hidden">
                              <img 
                                src={course.image} 
                                alt={course.title} 
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute top-2 right-2">
                                <Chip 
                                  color={getLevelColor(course.level) as any} 
                                  variant="flat"
                                  size="sm"
                                >
                                  {course.level.charAt(0).toUpperCase() + course.level.slice(1)}
                                </Chip>
                              </div>
                            </div>
                            
                            <div className="p-4 space-y-3">
                              <h3 className="text-md font-semibold">{course.title}</h3>
                              <p className="text-sm text-foreground-600 line-clamp-2">{course.description}</p>
                              
                              <div className="flex items-center justify-between text-xs text-foreground-500">
                                <span>{course.modules} modules</span>
                                <span>{course.duration}</span>
                              </div>
                              
                              <div className="space-y-1">
                                <div className="flex justify-between text-xs">
                                  <span>Progress</span>
                                  <span>{course.progress}%</span>
                                </div>
                                <Progress 
                                  value={course.progress} 
                                  color={getProgressColor(course.progress) as any}
                                  size="sm"
                                  className="h-1"
                                />
                              </div>
                              
                              <Button
                                color="primary"
                                variant={course.progress > 0 ? "flat" : "solid"}
                                fullWidth
                                endContent={<Icon icon="lucide:arrow-right" />}
                              >
                                {course.progress > 0 ? "Continue" : "Start"} Course
                              </Button>
                            </div>
                          </CardBody>
                        </Card>
                      ))}
                    </div>
                  )}
                </div>
              </Tab>
              
              <Tab 
                key="certifications" 
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:award" />
                    <span>Certifications</span>
                  </div>
                }
              >
                <div className="pt-4 space-y-6">
                  <div className="flex flex-col md:flex-row gap-4">
                    <Select
                      label="Level"
                      selectedKeys={[selectedLevel]}
                      onChange={(e) => setSelectedLevel(e.target.value)}
                      className="md:w-1/3"
                    >
                      {levels.map(level => (
                        <SelectItem key={level.id} value={level.id}>{level.name}</SelectItem>
                      ))}
                    </Select>
                    
                    <div className="md:w-1/3 flex items-end">
                      <Button
                        variant="flat"
                        color="primary"
                        className="w-full"
                        startContent={<Icon icon="lucide:filter" />}
                        onPress={() => {
                          setSelectedLevel("all");
                        }}
                      >
                        Reset Filters
                      </Button>
                    </div>
                  </div>
                  
                  {filteredCertifications.length === 0 ? (
                    <div className="text-center py-12">
                      <Icon icon="lucide:search" className="mx-auto text-foreground-300" width={48} height={48} />
                      <p className="mt-2 text-foreground-500">
                        No certifications match your filters. Try adjusting your criteria.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredCertifications.map(cert => (
                        <Card key={cert.id}>
                          <CardBody>
                            <div className="flex flex-col md:flex-row gap-4">
                              <div className="md:w-3/4">
                                <div className="flex items-center gap-2 mb-2">
                                  <h3 className="text-md font-semibold">{cert.name}</h3>
                                  <Chip 
                                    color={getLevelColor(cert.level) as any} 
                                    variant="flat"
                                    size="sm"
                                  >
                                    {cert.level.charAt(0).toUpperCase() + cert.level.slice(1)}
                                  </Chip>
                                </div>
                                
                                <p className="text-xs text-foreground-500 mb-2">
                                  Issuing Organization: {cert.organization}
                                </p>
                                
                                <p className="text-sm text-foreground-600">
                                  {cert.description}
                                </p>
                                
                                {cert.prerequisites && cert.prerequisites.length > 0 && (
                                  <div className="mt-3">
                                    <p className="text-xs font-medium">Prerequisites:</p>
                                    <ul className="text-xs text-foreground-600 list-disc pl-4 mt-1">
                                      {cert.prerequisites.map((prereq, index) => (
                                        <li key={index}>{prereq}</li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                              
                              <div className="md:w-1/4 flex flex-col justify-center items-center gap-3">
                                <Button
                                  color="primary"
                                  fullWidth
                                  endContent={<Icon icon="lucide:external-link" />}
                                >
                                  Learn More
                                </Button>
                                
                                <Button
                                  variant="flat"
                                  fullWidth
                                  endContent={<Icon icon="lucide:bookmark" />}
                                >
                                  Save
                                </Button>
                              </div>
                            </div>
                          </CardBody>
                        </Card>
                      ))}
                    </div>
                  )}
                </div>
              </Tab>
              
              <Tab 
                key="learning-paths" 
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:git-branch" />
                    <span>Learning Paths</span>
                  </div>
                }
              >
                <div className="pt-4 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="bg-primary-50 dark:bg-primary-900/10 border border-primary-200">
                      <CardBody>
                        <h3 className="text-lg font-semibold mb-3">Security Analyst Path</h3>
                        <p className="text-sm text-foreground-600 mb-4">
                          Develop the skills needed to become a Security Operations Center (SOC) analyst, 
                          focusing on threat detection, incident response, and security monitoring.
                        </p>
                        
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-800 flex items-center justify-center text-primary-600">
                              1
                            </div>
                            <div>
                              <p className="text-sm font-medium">Cybersecurity Fundamentals</p>
                              <p className="text-xs text-foreground-500">4 hours • Beginner</p>
                            </div>
                            <Chip size="sm" color="success" variant="flat" className="ml-auto">
                              Completed
                            </Chip>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-800 flex items-center justify-center text-primary-600">
                              2
                            </div>
                            <div>
                              <p className="text-sm font-medium">Network Security</p>
                              <p className="text-xs text-foreground-500">8 hours • Intermediate</p>
                            </div>
                            <Chip size="sm" color="warning" variant="flat" className="ml-auto">
                              In Progress
                            </Chip>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-800 flex items-center justify-center text-primary-600">
                              3
                            </div>
                            <div>
                              <p className="text-sm font-medium">Security Information & Event Management</p>
                              <p className="text-xs text-foreground-500">10 hours • Intermediate</p>
                            </div>
                            <Chip size="sm" color="default" variant="flat" className="ml-auto">
                              Not Started
                            </Chip>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-800 flex items-center justify-center text-primary-600">
                              4
                            </div>
                            <div>
                              <p className="text-sm font-medium">Threat Hunting & Incident Response</p>
                              <p className="text-xs text-foreground-500">12 hours • Advanced</p>
                            </div>
                            <Chip size="sm" color="default" variant="flat" className="ml-auto">
                              Not Started
                            </Chip>
                          </div>
                        </div>
                        
                        <div className="mt-6">
                          <div className="flex justify-between text-sm mb-1">
                            <span>Path Progress</span>
                            <span>25%</span>
                          </div>
                          <Progress value={25} color="primary" className="h-2" />
                        </div>
                        
                        <div className="mt-4 flex justify-end">
                          <Button
                            color="primary"
                            endContent={<Icon icon="lucide:arrow-right" />}
                          >
                            Continue Path
                          </Button>
                        </div>
                      </CardBody>
                    </Card>
                    
                    <Card className="bg-success-50 dark:bg-success-900/10 border border-success-200">
                      <CardBody>
                        <h3 className="text-lg font-semibold mb-3">Penetration Tester Path</h3>
                        <p className="text-sm text-foreground-600 mb-4">
                          Learn the skills required to identify vulnerabilities in systems and networks through 
                          authorized simulated attacks to improve security posture.
                        </p>
                        
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-success-100 dark:bg-success-800 flex items-center justify-center text-success-600">
                              1
                            </div>
                            <div>
                              <p className="text-sm font-medium">Cybersecurity Fundamentals</p>
                              <p className="text-xs text-foreground-500">4 hours • Beginner</p>
                            </div>
                            <Chip size="sm" color="success" variant="flat" className="ml-auto">
                              Completed
                            </Chip>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-success-100 dark:bg-success-800 flex items-center justify-center text-success-600">
                              2
                            </div>
                            <div>
                              <p className="text-sm font-medium">Network Security</p>
                              <p className="text-xs text-foreground-500">8 hours • Intermediate</p>
                            </div>
                            <Chip size="sm" color="default" variant="flat" className="ml-auto">
                              Not Started
                            </Chip>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-success-100 dark:bg-success-800 flex items-center justify-center text-success-600">
                              3
                            </div>
                            <div>
                              <p className="text-sm font-medium">Web Application Security</p>
                              <p className="text-xs text-foreground-500">7 hours • Intermediate</p>
                            </div>
                            <Chip size="sm" color="default" variant="flat" className="ml-auto">
                              Not Started
                            </Chip>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-success-100 dark:bg-success-800 flex items-center justify-center text-success-600">
                              4
                            </div>
                            <div>
                              <p className="text-sm font-medium">Ethical Hacking</p>
                              <p className="text-xs text-foreground-500">12 hours • Advanced</p>
                            </div>
                            <Chip size="sm" color="default" variant="flat" className="ml-auto">
                              Not Started
                            </Chip>
                          </div>
                        </div>
                        
                        <div className="mt-6">
                          <div className="flex justify-between text-sm mb-1">
                            <span>Path Progress</span>
                            <span>10%</span>
                          </div>
                          <Progress value={10} color="success" className="h-2" />
                        </div>
                        
                        <div className="mt-4 flex justify-end">
                          <Button
                            color="success"
                            endContent={<Icon icon="lucide:arrow-right" />}
                          >
                            Continue Path
                          </Button>
                        </div>
                      </CardBody>
                    </Card>
                    
                    <Card className="bg-secondary-50 dark:bg-secondary-900/10 border border-secondary-200">
                      <CardBody>
                        <h3 className="text-lg font-semibold mb-3">Security Engineer Path</h3>
                        <p className="text-sm text-foreground-600 mb-4">
                          Develop expertise in designing, implementing, and maintaining security systems and infrastructure
                          to protect organizational assets.
                        </p>
                        
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-secondary-100 dark:bg-secondary-800 flex items-center justify-center text-secondary-600">
                              1
                            </div>
                            <div>
                              <p className="text-sm font-medium">Cybersecurity Fundamentals</p>
                              <p className="text-xs text-foreground-500">4 hours • Beginner</p>
                            </div>
                            <Chip size="sm" color="success" variant="flat" className="ml-auto">
                              Completed
                            </Chip>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-secondary-100 dark:bg-secondary-800 flex items-center justify-center text-secondary-600">
                              2
                            </div>
                            <div>
                              <p className="text-sm font-medium">Network Security</p>
                              <p className="text-xs text-foreground-500">8 hours • Intermediate</p>
                            </div>
                            <Chip size="sm" color="default" variant="flat" className="ml-auto">
                              Not Started
                            </Chip>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-secondary-100 dark:bg-secondary-800 flex items-center justify-center text-secondary-600">
                              3
                            </div>
                            <div>
                              <p className="text-sm font-medium">Cloud Security</p>
                              <p className="text-xs text-foreground-500">9 hours • Intermediate</p>
                            </div>
                            <Chip size="sm" color="default" variant="flat" className="ml-auto">
                              Not Started
                            </Chip>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-secondary-100 dark:bg-secondary-800 flex items-center justify-center text-secondary-600">
                              4
                            </div>
                            <div>
                              <p className="text-sm font-medium">Security Architecture & Engineering</p>
                              <p className="text-xs text-foreground-500">14 hours • Advanced</p>
                            </div>
                            <Chip size="sm" color="default" variant="flat" className="ml-auto">
                              Not Started
                            </Chip>
                          </div>
                        </div>
                        
                        <div className="mt-6">
                          <div className="flex justify-between text-sm mb-1">
                            <span>Path Progress</span>
                            <span>10%</span>
                          </div>
                          <Progress value={10} color="secondary" className="h-2" />
                        </div>
                        
                        <div className="mt-4 flex justify-end">
                          <Button
                            color="secondary"
                            endContent={<Icon icon="lucide:arrow-right" />}
                          >
                            Continue Path
                          </Button>
                        </div>
                      </CardBody>
                    </Card>
                    
                    <Card className="bg-warning-50 dark:bg-warning-900/10 border border-warning-200">
                      <CardBody>
                        <h3 className="text-lg font-semibold mb-3">Security Management Path</h3>
                        <p className="text-sm text-foreground-600 mb-4">
                          Develop leadership skills for managing security teams, programs, and governance
                          to align security with business objectives.
                        </p>
                        
                        <div className="space-y-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-warning-100 dark:bg-warning-800 flex items-center justify-center text-warning-600">
                              1
                            </div>
                            <div>
                              <p className="text-sm font-medium">Cybersecurity Fundamentals</p>
                              <p className="text-xs text-foreground-500">4 hours • Beginner</p>
                            </div>
                            <Chip size="sm" color="success" variant="flat" className="ml-auto">
                              Completed
                            </Chip>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-warning-100 dark:bg-warning-800 flex items-center justify-center text-warning-600">
                              2
                            </div>
                            <div>
                              <p className="text-sm font-medium">Security Governance & Compliance</p>
                              <p className="text-xs text-foreground-500">6 hours • Intermediate</p>
                            </div>
                            <Chip size="sm" color="default" variant="flat" className="ml-auto">
                              Not Started
                            </Chip>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-warning-100 dark:bg-warning-800 flex items-center justify-center text-warning-600">
                              3
                            </div>
                            <div>
                              <p className="text-sm font-medium">Risk Management</p>
                              <p className="text-xs text-foreground-500">8 hours • Intermediate</p>
                            </div>
                            <Chip size="sm" color="default" variant="flat" className="ml-auto">
                              Not Started
                            </Chip>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-warning-100 dark:bg-warning-800 flex items-center justify-center text-warning-600">
                              4
                            </div>
                            <div>
                              <p className="text-sm font-medium">Security Program Management</p>
                              <p className="text-xs text-foreground-500">10 hours • Advanced</p>
                            </div>
                            <Chip size="sm" color="default" variant="flat" className="ml-auto">
                              Not Started
                            </Chip>
                          </div>
                        </div>
                        
                        <div className="mt-6">
                          <div className="flex justify-between text-sm mb-1">
                            <span>Path Progress</span>
                            <span>10%</span>
                          </div>
                          <Progress value={10} color="warning" className="h-2" />
                        </div>
                        
                        <div className="mt-4 flex justify-end">
                          <Button
                            color="warning"
                            endContent={<Icon icon="lucide:arrow-right" />}
                          >
                            Continue Path
                          </Button>
                        </div>
                      </CardBody>
                    </Card>
                  </div>
                </div>
              </Tab>
            </Tabs>
          </CardBody>
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardBody>
              <h2 className="text-lg font-semibold mb-4">Your Progress</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Cybersecurity Fundamentals</span>
                    <span>100%</span>
                  </div>
                  <Progress value={100} color="success" className="h-2" />
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Applied Cryptography</span>
                    <span>75%</span>
                  </div>
                  <Progress value={75} color="primary" className="h-2" />
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Network Security</span>
                    <span>40%</span>
                  </div>
                  <Progress value={40} color="warning" className="h-2" />
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Web Application Security</span>
                    <span>20%</span>
                  </div>
                  <Progress value={20} color="danger" className="h-2" />
                </div>
                
                <div className="pt-4 border-t border-default-200">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">Overall Progress</span>
                    <span className="font-medium">47%</span>
                  </div>
                  <Progress value={47} color="primary" className="h-2" />
                </div>
              </div>
            </CardBody>
          </Card>
          
          <Card>
            <CardBody>
              <h2 className="text-lg font-semibold mb-4">Upcoming Events</h2>
              <div className="space-y-3">
                <div className="p-3 border border-default-200 rounded-medium">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon icon="lucide:calendar" className="text-primary-500" />
                    <h3 className="text-sm font-medium">Webinar: Zero Trust Security</h3>
                  </div>
                  <p className="text-xs text-foreground-600 mb-2">
                    Learn about implementing Zero Trust architecture in modern enterprises.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-foreground-500">June 15, 2023 • 2:00 PM</span>
                    <Button size="sm" variant="flat" color="primary">Register</Button>
                  </div>
                </div>
                
                <div className="p-3 border border-default-200 rounded-medium">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon icon="lucide:users" className="text-primary-500" />
                    <h3 className="text-sm font-medium">Workshop: Threat Hunting</h3>
                  </div>
                  <p className="text-xs text-foreground-600 mb-2">
                    Hands-on workshop on proactive threat hunting techniques.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-foreground-500">June 22, 2023 • 10:00 AM</span>
                    <Button size="sm" variant="flat" color="primary">Register</Button>
                  </div>
                </div>
                
                <div className="p-3 border border-default-200 rounded-medium">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon icon="lucide:video" className="text-primary-500" />
                    <h3 className="text-sm font-medium">Live Demo: SIEM Implementation</h3>
                  </div>
                  <p className="text-xs text-foreground-600 mb-2">
                    Live demonstration of setting up and configuring a SIEM solution.
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-foreground-500">June 30, 2023 • 1:00 PM</span>
                    <Button size="sm" variant="flat" color="primary">Register</Button>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
          
          <Card>
            <CardBody>
              <h2 className="text-lg font-semibold mb-4">Resources</h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500">
                    <Icon icon="lucide:book" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium">NIST Cybersecurity Framework</h3>
                    <p className="text-xs text-foreground-600">
                      Guidelines for managing and reducing cybersecurity risk.
                    </p>
                    <Button size="sm" variant="light" className="mt-1 h-7 px-2" endContent={<Icon icon="lucide:external-link" size={14} />}>
                      View Resource
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500">
                    <Icon icon="lucide:file-text" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium">OWASP Top 10</h3>
                    <p className="text-xs text-foreground-600">
                      Standard awareness document for web application security risks.
                    </p>
                    <Button size="sm" variant="light" className="mt-1 h-7 px-2" endContent={<Icon icon="lucide:external-link" size={14} />}>
                      View Resource
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500">
                    <Icon icon="lucide:video" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium">Incident Response Playbooks</h3>
                    <p className="text-xs text-foreground-600">
                      Step-by-step guides for responding to common security incidents.
                    </p>
                    <Button size="sm" variant="light" className="mt-1 h-7 px-2" endContent={<Icon icon="lucide:external-link" size={14} />}>
                      View Resource
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500">
                    <Icon icon="lucide:tool" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium">Security Tools Directory</h3>
                    <p className="text-xs text-foreground-600">
                      Comprehensive list of security tools with guides and tutorials.
                    </p>
                    <Button size="sm" variant="light" className="mt-1 h-7 px-2" endContent={<Icon icon="lucide:external-link" size={14} />}>
                      View Resource
                    </Button>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};