import React from "react";
import { 
  Card, 
  CardBody, 
  Button, 
  Input,
  Chip,
  Tabs,
  Tab,
  Divider
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  date: Date;
  category: string;
  severity?: "critical" | "high" | "medium" | "low";
  url: string;
  image?: string;
}

export const SecurityNews = () => {
  const [activeTab, setActiveTab] = React.useState("latest");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all");
  
  const newsItems: NewsItem[] = [
    {
      id: "news-1",
      title: "Critical Vulnerability Discovered in Popular Web Framework",
      summary: "Security researchers have discovered a remote code execution vulnerability affecting millions of websites. Patch immediately.",
      source: "CyberSecurity News",
      date: new Date("2023-06-05"),
      category: "vulnerability",
      severity: "critical",
      url: "#",
      image: "https://img.heroui.chat/image/ai?w=400&h=225&u=news1"
    },
    {
      id: "news-2",
      title: "New Ransomware Variant Targeting Healthcare Sector",
      summary: "A sophisticated ransomware operation is specifically targeting hospitals and healthcare providers with phishing campaigns.",
      source: "Threat Intelligence Weekly",
      date: new Date("2023-06-03"),
      category: "threat",
      severity: "high",
      url: "#",
      image: "https://img.heroui.chat/image/ai?w=400&h=225&u=news2"
    },
    {
      id: "news-3",
      title: "NIST Releases Updated Cybersecurity Framework",
      summary: "The National Institute of Standards and Technology has released version 2.0 of its Cybersecurity Framework with expanded guidance.",
      source: "Government Security Journal",
      date: new Date("2023-06-01"),
      category: "compliance",
      url: "#",
      image: "https://img.heroui.chat/image/ai?w=400&h=225&u=news3"
    },
    {
      id: "news-4",
      title: "Major Cloud Provider Announces Enhanced Security Features",
      summary: "New security capabilities include improved threat detection, automated response, and zero trust implementation options.",
      source: "Cloud Computing Magazine",
      date: new Date("2023-05-28"),
      category: "product",
      url: "#",
      image: "https://img.heroui.chat/image/ai?w=400&h=225&u=news4"
    },
    {
      id: "news-5",
      title: "Global Cybersecurity Skills Shortage Reaches Critical Levels",
      summary: "Industry report highlights growing gap between security demands and available skilled professionals.",
      source: "Security Workforce Journal",
      date: new Date("2023-05-25"),
      category: "industry",
      url: "#",
      image: "https://img.heroui.chat/image/ai?w=400&h=225&u=news5"
    },
    {
      id: "news-6",
      title: "Zero-Day Vulnerability in Mobile Operating System Patched",
      summary: "Urgent update released to address actively exploited vulnerability affecting millions of devices.",
      source: "Mobile Security Alert",
      date: new Date("2023-05-20"),
      category: "vulnerability",
      severity: "critical",
      url: "#",
      image: "https://img.heroui.chat/image/ai?w=400&h=225&u=news6"
    }
  ];
  
  const categories = [
    { id: "all", name: "All Categories" },
    { id: "vulnerability", name: "Vulnerabilities" },
    { id: "threat", name: "Threats" },
    { id: "compliance", name: "Compliance" },
    { id: "product", name: "Products & Services" },
    { id: "industry", name: "Industry News" }
  ];
  
  const filteredNews = newsItems
    .filter(item => {
      // Filter by search query
      if (searchQuery && !item.title.toLowerCase().includes(searchQuery.toLowerCase()) && 
          !item.summary.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      
      // Filter by category
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      
      // Filter by tab
      if (activeTab === "vulnerabilities" && item.category !== "vulnerability") {
        return false;
      }
      
      if (activeTab === "threats" && item.category !== "threat") {
        return false;
      }
      
      return true;
    })
    .sort((a, b) => b.date.getTime() - a.date.getTime()); // Sort by date, newest first
  
  const getSeverityColor = (severity?: string) => {
    switch (severity) {
      case "critical": return "danger";
      case "high": return "warning";
      case "medium": return "primary";
      case "low": return "success";
      default: return "default";
    }
  };
  
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "vulnerability": return "danger";
      case "threat": return "warning";
      case "compliance": return "success";
      case "product": return "primary";
      case "industry": return "secondary";
      default: return "default";
    }
  };
  
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString("en-US", { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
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

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Security News & Alerts</h1>
          <p className="text-foreground-500 mt-1">
            Stay informed about the latest cybersecurity threats, vulnerabilities, and industry updates
          </p>
        </div>
      </div>
      
      <div className="space-y-6">
        <Card>
          <CardBody className="p-0">
            <Tabs 
              aria-label="News categories" 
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
                key="latest" 
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:clock" />
                    <span>Latest News</span>
                  </div>
                }
              >
                <div className="pt-4 space-y-4">
                  <div className="flex flex-col md:flex-row gap-4">
                    <Input
                      placeholder="Search news..."
                      value={searchQuery}
                      onValueChange={setSearchQuery}
                      startContent={<Icon icon="lucide:search" />}
                      className="flex-1"
                    />
                    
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
                  </div>
                  
                  {filteredNews.length === 0 ? (
                    <div className="text-center py-12">
                      <Icon icon="lucide:search" className="mx-auto text-foreground-300" width={48} height={48} />
                      <p className="mt-2 text-foreground-500">
                        No news items match your search criteria.
                      </p>
                    </div>
                  ) : (
                    <motion.div 
                      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                      variants={container}
                      initial="hidden"
                      animate="show"
                    >
                      {filteredNews.map(news => (
                        <motion.div key={news.id} variants={item}>
                          <Card isPressable className="overflow-hidden h-full">
                            <CardBody className="p-0">
                              <div className="relative h-40 overflow-hidden">
                                <img 
                                  src={news.image} 
                                  alt={news.title} 
                                  className="w-full h-full object-cover"
                                />
                                {news.severity && (
                                  <div className="absolute top-2 right-2">
                                    <Chip 
                                      color={getSeverityColor(news.severity) as any} 
                                      variant="flat"
                                      size="sm"
                                    >
                                      {news.severity.charAt(0).toUpperCase() + news.severity.slice(1)}
                                    </Chip>
                                  </div>
                                )}
                              </div>
                              
                              <div className="p-4 space-y-3">
                                <div className="flex items-center gap-2">
                                  <Chip 
                                    color={getCategoryColor(news.category) as any} 
                                    variant="flat"
                                    size="sm"
                                  >
                                    {news.category.charAt(0).toUpperCase() + news.category.slice(1)}
                                  </Chip>
                                  <span className="text-xs text-foreground-500">{formatDate(news.date)}</span>
                                </div>
                                
                                <h3 className="text-md font-semibold line-clamp-2">{news.title}</h3>
                                <p className="text-sm text-foreground-600 line-clamp-3">{news.summary}</p>
                                
                                <div className="flex items-center justify-between pt-2">
                                  <span className="text-xs text-foreground-500">{news.source}</span>
                                  <Button
                                    size="sm"
                                    variant="flat"
                                    color="primary"
                                    endContent={<Icon icon="lucide:external-link" size={14} />}
                                  >
                                    Read More
                                  </Button>
                                </div>
                              </div>
                            </CardBody>
                          </Card>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </div>
              </Tab>
              
              <Tab 
                key="vulnerabilities" 
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:alert-triangle" />
                    <span>Vulnerabilities</span>
                  </div>
                }
              >
                <div className="pt-4 space-y-4">
                  <Input
                    placeholder="Search vulnerabilities..."
                    value={searchQuery}
                    onValueChange={setSearchQuery}
                    startContent={<Icon icon="lucide:search" />}
                  />
                  
                  {filteredNews.length === 0 ? (
                    <div className="text-center py-12">
                      <Icon icon="lucide:search" className="mx-auto text-foreground-300" width={48} height={48} />
                      <p className="mt-2 text-foreground-500">
                        No vulnerability alerts match your search criteria.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredNews.map(news => (
                        <Card key={news.id}>
                          <CardBody>
                            <div className="flex flex-col md:flex-row gap-4">
                              <div className="md:w-3/4">
                                <div className="flex items-center gap-2 mb-2">
                                  <h3 className="font-semibold">{news.title}</h3>
                                  {news.severity && (
                                    <Chip 
                                      color={getSeverityColor(news.severity) as any} 
                                      variant="flat"
                                      size="sm"
                                    >
                                      {news.severity.charAt(0).toUpperCase() + news.severity.slice(1)}
                                    </Chip>
                                  )}
                                </div>
                                
                                <p className="text-sm text-foreground-600 mb-3">{news.summary}</p>
                                
                                <div className="flex items-center gap-4 text-xs text-foreground-500">
                                  <span>{news.source}</span>
                                  <span>{formatDate(news.date)}</span>
                                </div>
                              </div>
                              
                              <div className="md:w-1/4 flex flex-col justify-center items-center gap-2">
                                <Button
                                  color="primary"
                                  fullWidth
                                  endContent={<Icon icon="lucide:external-link" />}
                                >
                                  Read More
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
                key="threats" 
                title={
                  <div className="flex items-center gap-2">
                    <Icon icon="lucide:shield-alert" />
                    <span>Threat Intelligence</span>
                  </div>
                }
              >
                <div className="pt-4 space-y-4">
                  <Input
                    placeholder="Search threats..."
                    value={searchQuery}
                    onValueChange={setSearchQuery}
                    startContent={<Icon icon="lucide:search" />}
                  />
                  
                  {filteredNews.length === 0 ? (
                    <div className="text-center py-12">
                      <Icon icon="lucide:search" className="mx-auto text-foreground-300" width={48} height={48} />
                      <p className="mt-2 text-foreground-500">
                        No threat intelligence items match your search criteria.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredNews.map(news => (
                        <Card key={news.id}>
                          <CardBody>
                            <div className="flex flex-col md:flex-row gap-4">
                              <div className="md:w-1/4">
                                <img 
                                  src={news.image} 
                                  alt={news.title} 
                                  className="w-full h-32 object-cover rounded-medium"
                                />
                              </div>
                              
                              <div className="md:w-3/4">
                                <div className="flex items-center gap-2 mb-2">
                                  <h3 className="font-semibold">{news.title}</h3>
                                  {news.severity && (
                                    <Chip 
                                      color={getSeverityColor(news.severity) as any} 
                                      variant="flat"
                                      size="sm"
                                    >
                                      {news.severity.charAt(0).toUpperCase() + news.severity.slice(1)}
                                    </Chip>
                                  )}
                                </div>
                                
                                <p className="text-sm text-foreground-600 mb-3">{news.summary}</p>
                                
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-4 text-xs text-foreground-500">
                                    <span>{news.source}</span>
                                    <span>{formatDate(news.date)}</span>
                                  </div>
                                  
                                  <Button
                                    size="sm"
                                    color="primary"
                                    variant="flat"
                                    endContent={<Icon icon="lucide:external-link" />}
                                  >
                                    Read More
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </CardBody>
                        </Card>
                      ))}
                    </div>
                  )}
                </div>
              </Tab>
            </Tabs>
          </CardBody>
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-2">
            <CardBody>
              <h2 className="text-lg font-semibold mb-4">Featured Article</h2>
              
              <div className="space-y-4">
                <img 
                  src="https://img.heroui.chat/image/ai?w=800&h=400&u=featured" 
                  alt="Zero Trust Security" 
                  className="w-full h-64 object-cover rounded-medium"
                />
                
                <div>
                  <h3 className="text-xl font-semibold">Implementing Zero Trust Security in Modern Enterprises</h3>
                  <div className="flex items-center gap-4 text-sm text-foreground-500 mt-1 mb-3">
                    <span>By Security Expert Team</span>
                    <span>June 1, 2023</span>
                    <Chip color="primary" variant="flat" size="sm">Featured</Chip>
                  </div>
                  
                  <p className="text-sm text-foreground-600">
                    Zero Trust security is a strategic approach that eliminates the concept of trust from an organization's network architecture. 
                    Traditional security models operate on the assumption that everything inside the organization's network should be trusted. 
                    However, Zero Trust follows the principle of "never trust, always verify," requiring strict identity verification for every 
                    person and device trying to access resources, regardless of whether they are inside or outside the network perimeter.
                  </p>
                  
                  <div className="mt-4">
                    <Button
                      color="primary"
                      endContent={<Icon icon="lucide:arrow-right" />}
                    >
                      Read Full Article
                    </Button>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
          
          <Card>
            <CardBody>
              <h2 className="text-lg font-semibold mb-4">Security Advisories</h2>
              
              <div className="space-y-3">
                <div className="p-3 border border-danger-200 bg-danger-50 dark:bg-danger-900/10 rounded-medium">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon icon="lucide:alert-triangle" className="text-danger-500" />
                    <h3 className="text-sm font-medium">Critical Apache Vulnerability</h3>
                  </div>
                  <p className="text-xs text-foreground-600 mb-2">
                    Update to Apache HTTP Server 2.4.56 immediately to patch remote code execution vulnerability.
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-foreground-500">CVE-2023-12345</span>
                    <Button size="sm" variant="flat" color="danger">Details</Button>
                  </div>
                </div>
                
                <div className="p-3 border border-warning-200 bg-warning-50 dark:bg-warning-900/10 rounded-medium">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon icon="lucide:alert-circle" className="text-warning-500" />
                    <h3 className="text-sm font-medium">OpenSSL Security Update</h3>
                  </div>
                  <p className="text-xs text-foreground-600 mb-2">
                    Multiple vulnerabilities addressed in latest OpenSSL release. Update recommended.
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-foreground-500">CVE-2023-67890</span>
                    <Button size="sm" variant="flat" color="warning">Details</Button>
                  </div>
                </div>
                
                <div className="p-3 border border-primary-200 bg-primary-50 dark:bg-primary-900/10 rounded-medium">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon icon="lucide:info" className="text-primary-500" />
                    <h3 className="text-sm font-medium">Windows Security Patches</h3>
                  </div>
                  <p className="text-xs text-foreground-600 mb-2">
                    Microsoft released June security updates addressing 38 vulnerabilities.
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-foreground-500">Multiple CVEs</span>
                    <Button size="sm" variant="flat" color="primary">Details</Button>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 flex justify-end">
                <Button
                  variant="flat"
                  color="primary"
                  endContent={<Icon icon="lucide:arrow-right" />}
                >
                  View All Advisories
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>
        
        <Card>
          <CardBody>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Security Resources</h2>
              <Button
                variant="flat"
                color="primary"
                size="sm"
                endContent={<Icon icon="lucide:arrow-right" />}
              >
                View All
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardBody>
                  <div className="flex flex-col items-center text-center p-2">
                    <div className="p-3 rounded-full bg-primary-100 dark:bg-primary-900/20 text-primary-500 mb-3">
                      <Icon icon="lucide:book" width={24} height={24} />
                    </div>
                    <h3 className="text-sm font-medium mb-1">Security Guides</h3>
                    <p className="text-xs text-foreground-500 mb-3">
                      Step-by-step guides for implementing security best practices
                    </p>
                    <Button
                      size="sm"
                      variant="flat"
                      color="primary"
                      fullWidth
                    >
                      Browse Guides
                    </Button>
                  </div>
                </CardBody>
              </Card>
              
              <Card>
                <CardBody>
                  <div className="flex flex-col items-center text-center p-2">
                    <div className="p-3 rounded-full bg-success-100 dark:bg-success-900/20 text-success-500 mb-3">
                      <Icon icon="lucide:file-text" width={24} height={24} />
                    </div>
                    <h3 className="text-sm font-medium mb-1">Whitepapers</h3>
                    <p className="text-xs text-foreground-500 mb-3">
                      In-depth research and analysis on security topics
                    </p>
                    <Button
                      size="sm"
                      variant="flat"
                      color="success"
                      fullWidth
                    >
                      Download
                    </Button>
                  </div>
                </CardBody>
              </Card>
              
              <Card>
                <CardBody>
                  <div className="flex flex-col items-center text-center p-2">
                    <div className="p-3 rounded-full bg-warning-100 dark:bg-warning-900/20 text-warning-500 mb-3">
                      <Icon icon="lucide:video" width={24} height={24} />
                    </div>
                    <h3 className="text-sm font-medium mb-1">Webinars</h3>
                    <p className="text-xs text-foreground-500 mb-3">
                      Expert presentations on cybersecurity challenges
                    </p>
                    <Button
                      size="sm"
                      variant="flat"
                      color="warning"
                      fullWidth
                    >
                      Watch Now
                    </Button>
                  </div>
                </CardBody>
              </Card>
              
              <Card>
                <CardBody>
                  <div className="flex flex-col items-center text-center p-2">
                    <div className="p-3 rounded-full bg-secondary-100 dark:bg-secondary-900/20 text-secondary-500 mb-3">
                      <Icon icon="lucide:tool" width={24} height={24} />
                    </div>
                    <h3 className="text-sm font-medium mb-1">Security Tools</h3>
                    <p className="text-xs text-foreground-500 mb-3">
                      Free and open-source security tools and utilities
                    </p>
                    <Button
                      size="sm"
                      variant="flat"
                      color="secondary"
                      fullWidth
                    >
                      Explore Tools
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};