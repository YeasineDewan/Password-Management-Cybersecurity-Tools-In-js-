import React from "react";
import { 
  Card, 
  CardBody, 
  Input, 
  Button, 
  Progress,
  Divider,
  Chip,
  Tooltip
} from "@heroui/react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

interface PasswordCheck {
  id: string;
  name: string;
  description: string;
  status: "passed" | "warning" | "failed" | "info";
  icon: string;
}

export const PasswordAnalyzer = () => {
  const [password, setPassword] = React.useState("");
  const [passwordStrength, setPasswordStrength] = React.useState(0);
  const [passwordChecks, setPasswordChecks] = React.useState<PasswordCheck[]>([]);
  const [passwordVisible, setPasswordVisible] = React.useState(false);
  const [commonBreaches, setCommonBreaches] = React.useState<string[]>([]);
  const [isChecking, setIsChecking] = React.useState(false);
  
  // Analyze password whenever it changes
  React.useEffect(() => {
    if (!password) {
      setPasswordStrength(0);
      setPasswordChecks([]);
      setCommonBreaches([]);
      return;
    }
    
    analyzePassword(password);
  }, [password]);
  
  const analyzePassword = (pwd: string) => {
    setIsChecking(true);
    
    // Simulate API delay
    setTimeout(() => {
      // Calculate strength
      let strength = 0;
      
      // Length check
      if (pwd.length >= 8) strength += 10;
      if (pwd.length >= 12) strength += 10;
      if (pwd.length >= 16) strength += 10;
      
      // Character variety check
      if (/[A-Z]/.test(pwd)) strength += 10;
      if (/[a-z]/.test(pwd)) strength += 10;
      if (/[0-9]/.test(pwd)) strength += 10;
      if (/[^A-Za-z0-9]/.test(pwd)) strength += 10;
      
      // Pattern checks
      if (!/(.)\1{2,}/.test(pwd)) strength += 10; // No character repeated 3+ times
      if (!/^(123456|password|qwerty|abc123)$/.test(pwd)) strength += 10; // Not common password
      if (!/12345|abcde|qwerty/.test(pwd)) strength += 10; // No common sequences
      
      // Normalize to 0-100
      setPasswordStrength(Math.min(100, strength));
      
      // Generate checks
      const checks: PasswordCheck[] = [
        {
          id: "length",
          name: "Length",
          description: "Password should be at least 12 characters long",
          status: pwd.length >= 12 ? "passed" : pwd.length >= 8 ? "warning" : "failed",
          icon: "lucide:ruler"
        },
        {
          id: "uppercase",
          name: "Uppercase Letters",
          description: "Should contain uppercase letters (A-Z)",
          status: /[A-Z]/.test(pwd) ? "passed" : "failed",
          icon: "lucide:type"
        },
        {
          id: "lowercase",
          name: "Lowercase Letters",
          description: "Should contain lowercase letters (a-z)",
          status: /[a-z]/.test(pwd) ? "passed" : "failed",
          icon: "lucide:type"
        },
        {
          id: "numbers",
          name: "Numbers",
          description: "Should contain numbers (0-9)",
          status: /[0-9]/.test(pwd) ? "passed" : "failed",
          icon: "lucide:hash"
        },
        {
          id: "special",
          name: "Special Characters",
          description: "Should contain special characters (!@#$%^&*)",
          status: /[^A-Za-z0-9]/.test(pwd) ? "passed" : "failed",
          icon: "lucide:asterisk"
        },
        {
          id: "repeats",
          name: "Repeated Characters",
          description: "Should not contain characters repeated 3+ times",
          status: !/(.)\1{2,}/.test(pwd) ? "passed" : "failed",
          icon: "lucide:repeat"
        },
        {
          id: "sequences",
          name: "Common Sequences",
          description: "Should not contain common sequences like '123456' or 'qwerty'",
          status: !/12345|abcde|qwerty/.test(pwd) ? "passed" : "failed",
          icon: "lucide:list-ordered"
        }
      ];
      
      setPasswordChecks(checks);
      
      // Simulate breach check
      // In a real app, this would call a service like "Have I Been Pwned"
      const mockBreaches = pwd.toLowerCase() === "password123" 
        ? ["Adobe (2013)", "LinkedIn (2016)", "MySpace (2008)"]
        : pwd.toLowerCase() === "qwerty123" 
        ? ["Yahoo (2014)", "Dropbox (2012)"]
        : [];
      
      setCommonBreaches(mockBreaches);
      setIsChecking(false);
    }, 500);
  };
  
  const getStrengthColor = () => {
    if (passwordStrength < 40) return "danger";
    if (passwordStrength < 70) return "warning";
    return "success";
  };
  
  const getStrengthLabel = () => {
    if (passwordStrength < 40) return "Weak";
    if (passwordStrength < 70) return "Moderate";
    return "Strong";
  };
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case "passed": return "success";
      case "warning": return "warning";
      case "failed": return "danger";
      default: return "default";
    }
  };
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "passed": return "lucide:check";
      case "warning": return "lucide:alert-circle";
      case "failed": return "lucide:x";
      default: return "lucide:info";
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Password Analyzer</h1>
          <p className="text-foreground-500 mt-1">
            Advanced password strength analysis and breach detection
          </p>
        </div>
      </div>
      
      <div className="space-y-6">
        <Card>
          <CardBody>
            <h2 className="text-xl font-semibold mb-4">Password Strength Analysis</h2>
            
            <div className="space-y-6">
              <Input
                label="Password"
                placeholder="Enter password to analyze"
                value={password}
                onValueChange={setPassword}
                type={passwordVisible ? "text" : "password"}
                endContent={
                  <Button
                    isIconOnly
                    variant="light"
                    onPress={() => setPasswordVisible(!passwordVisible)}
                  >
                    <Icon icon={passwordVisible ? "lucide:eye-off" : "lucide:eye"} />
                  </Button>
                }
              />
              
              {password && (
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm">Password Strength</span>
                      <span className={`text-sm font-medium text-${getStrengthColor()}-500`}>
                        {getStrengthLabel()} ({passwordStrength}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-default-100 overflow-hidden">
                      <motion.div 
                        className={`h-full bg-${getStrengthColor()}-500`}
                        initial={{ width: 0 }}
                        animate={{ width: `${passwordStrength}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                  
                  <Divider />
                  
                  <div>
                    <h3 className="text-md font-medium mb-3">Password Requirements</h3>
                    <div className="space-y-3">
                      {isChecking ? (
                        <div className="flex items-center justify-center py-4">
                          <div className="flex items-center gap-2">
                            <Icon icon="lucide:loader-2" className="animate-spin" />
                            <span className="text-sm">Analyzing password...</span>
                          </div>
                        </div>
                      ) : (
                        passwordChecks.map(check => (
                          <div key={check.id} className="flex items-start gap-3">
                            <div className={`p-1 rounded-full bg-${getStatusColor(check.status)}-100 dark:bg-${getStatusColor(check.status)}-900/20 text-${getStatusColor(check.status)}-500`}>
                              <Icon icon={getStatusIcon(check.status)} />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium">{check.name}</span>
                                <Icon icon={check.icon} className="text-foreground-400" size={14} />
                              </div>
                              <p className="text-xs text-foreground-500">{check.description}</p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                  
                  {commonBreaches.length > 0 && (
                    <>
                      <Divider />
                      
                      <div className="p-4 bg-danger-100 dark:bg-danger-900/20 rounded-medium">
                        <div className="flex items-center gap-2 text-danger-600 font-medium mb-2">
                          <Icon icon="lucide:alert-triangle" />
                          <span>Password Found in Data Breaches</span>
                        </div>
                        <p className="text-sm text-danger-600 mb-2">
                          This password has been found in the following data breaches:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {commonBreaches.map((breach, index) => (
                            <Chip key={index} color="danger" variant="flat" size="sm">{breach}</Chip>
                          ))}
                        </div>
                        <p className="text-xs text-danger-600 mt-2">
                          This password is known to attackers. Please choose a different password.
                        </p>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </CardBody>
        </Card>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardBody>
              <h2 className="text-lg font-semibold mb-4">Password Security Tips</h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <Icon icon="lucide:check" className="text-success-500 mt-0.5" />
                  <div>
                    <span className="font-medium">Use a passphrase</span>
                    <p className="text-sm text-foreground-500">
                      Combine multiple random words with numbers and symbols for a strong, memorable password.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <Icon icon="lucide:check" className="text-success-500 mt-0.5" />
                  <div>
                    <span className="font-medium">Avoid personal information</span>
                    <p className="text-sm text-foreground-500">
                      Don't use names, birthdays, or other personal details that could be easily guessed.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <Icon icon="lucide:check" className="text-success-500 mt-0.5" />
                  <div>
                    <span className="font-medium">Use a password manager</span>
                    <p className="text-sm text-foreground-500">
                      Store unique, complex passwords securely with a reputable password manager.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <Icon icon="lucide:check" className="text-success-500 mt-0.5" />
                  <div>
                    <span className="font-medium">Enable two-factor authentication</span>
                    <p className="text-sm text-foreground-500">
                      Add an extra layer of security beyond just passwords.
                    </p>
                  </div>
                </li>
              </ul>
            </CardBody>
          </Card>
          
          <Card>
            <CardBody>
              <h2 className="text-lg font-semibold mb-4">Common Password Attacks</h2>
              <div className="space-y-4">
                <div className="p-3 border border-default-200 rounded-medium">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon icon="lucide:zap" className="text-warning-500" />
                    <h3 className="font-medium">Brute Force Attack</h3>
                  </div>
                  <p className="text-sm text-foreground-600">
                    Systematically checks all possible combinations until the correct password is found.
                  </p>
                </div>
                
                <div className="p-3 border border-default-200 rounded-medium">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon icon="lucide:book" className="text-warning-500" />
                    <h3 className="font-medium">Dictionary Attack</h3>
                  </div>
                  <p className="text-sm text-foreground-600">
                    Uses a list of common words and passwords to attempt to gain access.
                  </p>
                </div>
                
                <div className="p-3 border border-default-200 rounded-medium">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon icon="lucide:user" className="text-warning-500" />
                    <h3 className="font-medium">Social Engineering</h3>
                  </div>
                  <p className="text-sm text-foreground-600">
                    Manipulates users into revealing passwords through phishing or impersonation.
                  </p>
                </div>
                
                <div className="p-3 border border-default-200 rounded-medium">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon icon="lucide:key-square" className="text-warning-500" />
                    <h3 className="font-medium">Credential Stuffing</h3>
                  </div>
                  <p className="text-sm text-foreground-600">
                    Uses stolen credentials from one breach to attempt access to other services.
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};