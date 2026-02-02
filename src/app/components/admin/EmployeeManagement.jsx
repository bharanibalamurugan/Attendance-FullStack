import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Badge } from '@/app/components/ui/badge';
import { Avatar, AvatarFallback } from '@/app/components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/app/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/app/components/ui/select';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/app/components/ui/tabs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/app/components/ui/accordion';
import {
  Users,
  Plus,
  Search,
  Building,
  UserPlus,
  Edit,
  Trash2,
  ChevronRight,
  ShieldCheck,
  ShieldAlert,
  Shield,
  Briefcase
} from 'lucide-react';

export function EmployeeManagement({ user }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    manager: '',
    role: 'user',
  });

  const [employees, setEmployees] = useState([
    {
      id: '1',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@company.com',
      phone: '+1 (555) 123-4567',
      employeeId: 'EMP001',
      department: 'Engineering',
      designation: 'Senior Developer',
      manager: 'John Doe',
      role: 'user',
      status: 'active',
      joinDate: '2024-01-15',
    },
    {
      id: '2',
      name: 'Michael Chen',
      email: 'michael.chen@company.com',
      phone: '+1 (555) 234-5678',
      employeeId: 'EMP002',
      department: 'Engineering',
      designation: 'Frontend Developer',
      manager: 'John Doe',
      role: 'user',
      status: 'active',
      joinDate: '2024-02-01',
    },
    {
      id: '3',
      name: 'Emily Davis',
      email: 'emily.davis@company.com',
      phone: '+1 (555) 345-6789',
      employeeId: 'EMP003',
      department: 'Design',
      designation: 'UI/UX Designer',
      manager: 'Jane Smith',
      role: 'user',
      status: 'active',
      joinDate: '2024-03-10',
    },
    {
      id: '4',
      name: 'John Doe',
      email: 'john.doe@company.com',
      phone: '+1 (555) 111-2222',
      employeeId: 'MGR001',
      department: 'Engineering',
      designation: 'Engineering Manager',
      manager: user?.name || 'Admin',
      role: 'manager',
      status: 'active',
      joinDate: '2023-06-01',
    },
    {
      id: '5',
      name: 'Jane Smith',
      email: 'jane.smith@company.com',
      phone: '+1 (555) 333-4444',
      employeeId: 'MGR002',
      department: 'Design',
      designation: 'Design Manager',
      manager: user?.name || 'Admin',
      role: 'manager',
      status: 'active',
      joinDate: '2023-08-15',
    },
  ]);

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const managers = employees.filter(emp => emp.role === 'manager' || emp.role === 'admin');

  const getDirectReports = (managerName) => {
    return employees.filter(emp => emp.manager === managerName);
  };

  const handleOpenAdd = () => {
    setIsEditMode(false);
    setSelectedEmployee(null);
    resetForm();
    setIsDialogOpen(true);
  };

  const handleOpenEdit = (employee) => {
    setIsEditMode(true);
    setSelectedEmployee(employee);
    setFormData({
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      department: employee.department,
      designation: employee.designation,
      manager: employee.manager,
      role: employee.role,
    });
    setIsDialogOpen(true);
  };

  const handleSaveEmployee = () => {
    if (isEditMode && selectedEmployee) {
      const updatedEmployees = employees.map(emp =>
        emp.id === selectedEmployee.id
          ? { ...emp, ...formData }
          : emp
      );
      setEmployees(updatedEmployees);
    } else {
      const newEmployee = {
        id: (employees.length + 1).toString(),
        ...formData,
        employeeId: `EMP${(employees.length + 1).toString().padStart(3, '0')}`,
        status: 'active',
        joinDate: new Date().toISOString().split('T')[0],
      };
      setEmployees([...employees, newEmployee]);
    }
    setIsDialogOpen(false);
    resetForm();
  };

  const handleDeleteEmployee = (id) => {
    if (confirm('Are you sure you want to delete this employee?')) {
      setEmployees(employees.filter(emp => emp.id !== id));
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      department: '',
      designation: '',
      manager: '',
      role: 'user',
    });
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case 'admin':
        return <Badge className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 gap-1"><ShieldCheck className="w-3 h-3" /> Admin</Badge>;
      case 'manager':
        return <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 gap-1"><Shield className="w-3 h-3" /> Manager</Badge>;
      case 'user':
        return <Badge variant="outline" className="gap-1"><Users className="w-3 h-3" /> Employee</Badge>;
      default:
        return <Badge variant="outline" className="gap-1"><Users className="w-3 h-3" /> Employee</Badge>;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
  };

  return (
    <motion.div
      className="p-4 lg:p-8 max-w-7xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-1">Employee Management</h1>
          <p className="text-muted-foreground">Manage organization users and roles</p>
        </div>
        <Button onClick={handleOpenAdd} className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 rounded-full px-6">
          <Plus className="w-4 h-4 mr-2" />
          Add Employee
        </Button>
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[650px] max-h-[90vh] overflow-y-auto p-0 border-0 shadow-2xl">
          <DialogHeader className="p-6 pb-4 bg-secondary/30 border-b border-border/50">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-xl ${isEditMode ? 'bg-amber-500/10' : 'bg-primary/10'}`}>
                {isEditMode ? <Edit className="w-6 h-6 text-amber-500" /> : <UserPlus className="w-6 h-6 text-primary" />}
              </div>
              <div>
                <DialogTitle className="text-xl">{isEditMode ? 'Edit Employee Profile' : 'Onboard New Employee'}</DialogTitle>
                <DialogDescription>
                  {isEditMode ? 'Update employee details and assignment.' : 'Enter employee information to create a new profile.'}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-xs font-semibold uppercase opacity-70">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. John Doe"
                  className="bg-secondary/20"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-xs font-semibold uppercase opacity-70">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. john@company.com"
                  className="bg-secondary/20"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-xs font-semibold uppercase opacity-70">Phone Number</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="e.g. +1 (555) 123-4567"
                  className="bg-secondary/20"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department" className="text-xs font-semibold uppercase opacity-70">Department</Label>
                <Select value={formData.department} onValueChange={(value) => setFormData({ ...formData, department: value })}>
                  <SelectTrigger className="bg-secondary/20">
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    {['Engineering', 'Design', 'Sales', 'Marketing', 'Operations', 'HR', 'Finance'].map(dept => (
                      <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="designation" className="text-xs font-semibold uppercase opacity-70">Designation</Label>
                <Input
                  id="designation"
                  value={formData.designation}
                  onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                  placeholder="e.g. Software Engineer"
                  className="bg-secondary/20"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role" className="text-xs font-semibold uppercase opacity-70">System Role</Label>
                <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                  <SelectTrigger className="bg-secondary/20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="user">Employee</SelectItem>
                    <SelectItem value="manager">Manager</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="manager" className="text-xs font-semibold uppercase opacity-70">Reporting Manager</Label>
              <Select value={formData.manager} onValueChange={(value) => setFormData({ ...formData, manager: value })}>
                <SelectTrigger className="bg-secondary/20 h-12">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 opacity-50" />
                    <SelectValue placeholder="Assign a manager" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {managers.map(manager => (
                    <SelectItem key={manager.id} value={manager.name}>
                      <div className="flex flex-col text-left">
                        <span className="font-medium">{manager.name}</span>
                        <span className="text-xs text-muted-foreground">{manager.designation}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter className="p-6 pt-2 bg-background">
            <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="h-11">
              Cancel
            </Button>
            <Button onClick={handleSaveEmployee} className="bg-primary hover:bg-primary/90 h-11 px-8">
              {isEditMode ? 'Save Changes' : 'Create Profile'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="mb-6 bg-secondary/50 p-1 w-full max-w-md grid grid-cols-2">
          <TabsTrigger value="all">Detailed List</TabsTrigger>
          <TabsTrigger value="managers">Manager List</TabsTrigger>
        </TabsList>

        <AnimatePresence mode="wait">
          <TabsContent value="all" className="space-y-6 mt-0">
            <motion.div variants={itemVariants} className="grid md:grid-cols-4 gap-4 mb-6">
              {[
                { label: "Total Headcount", value: employees.length, icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
                { label: "Managers", value: managers.length, icon: Shield, color: "text-purple-500", bg: "bg-purple-500/10" },
                { label: "Active Roles", value: employees.filter(e => e.status === 'active').length, icon: ShieldCheck, color: "text-emerald-500", bg: "bg-emerald-500/10" },
                { label: "Departments", value: new Set(employees.map(e => e.department)).size, icon: Building, color: "text-amber-500", bg: "bg-amber-500/10" },
              ].map((stat, i) => (
                <Card key={i} className="border border-border/50 shadow-sm">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase opacity-70 mb-1">{stat.label}</p>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    </div>
                    <div className={`p-3 rounded-full ${stat.bg}`}>
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="relative mb-6">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search employees by name, ID, or department..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11 h-12 bg-card border-border/50 shadow-sm focus:ring-primary/20"
              />
            </motion.div>

            <motion.div variants={itemVariants}>
              <Card className="border border-border/50 shadow-lg overflow-hidden">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-secondary/30 border-b border-border/50">
                          <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Employee</th>
                          <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Role Info</th>
                          <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Department</th>
                          <th className="text-left py-4 px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Reports To</th>
                          <th className="text-center py-4 px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                          <th className="text-right py-4 px-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border/50">
                        {filteredEmployees.map((employee) => (
                          <tr key={employee.id} className="group hover:bg-muted/30 transition-colors">
                            <td className="py-4 px-6">
                              <div className="flex items-center space-x-3">
                                <Avatar className="w-10 h-10 border border-border">
                                  <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">
                                    {(employee.name || 'U').split(' ').map(n => n[0]).join('')}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-semibold text-foreground text-sm">{employee.name}</p>
                                  <p className="text-xs text-muted-foreground">{employee.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-6">
                              <div className="flex flex-col gap-1">
                                <span className="text-sm font-medium text-foreground">{employee.designation}</span>
                                <div className="flex items-center gap-2">
                                  <span className="text-[10px] bg-secondary px-1.5 py-0.5 rounded text-muted-foreground">{employee.employeeId}</span>
                                  {getRoleBadge(employee.role)}
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-6">
                              <Badge variant="outline" className="font-normal border-border bg-background">{employee.department}</Badge>
                            </td>
                            <td className="py-4 px-6">
                              {employee.manager && (
                                <div className="flex items-center space-x-2">
                                  <Avatar className="w-6 h-6 border border-border">
                                    <AvatarFallback className="bg-secondary text-[10px]">
                                      {(employee.manager || '').split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                  </Avatar>
                                  <span className="text-sm text-muted-foreground">{employee.manager}</span>
                                </div>
                              )}
                            </td>
                            <td className="py-4 px-6 text-center">
                              <Badge className={`
                                ${employee.status === 'active' ? 'bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 shadow-none' : 'bg-secondary text-muted-foreground'}
                            `}>
                                {employee.status}
                              </Badge>
                            </td>
                            <td className="py-4 px-6 text-right">
                              <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button variant="ghost" size="icon" onClick={() => handleOpenEdit(employee)} className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10">
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="icon" onClick={() => handleDeleteEmployee(employee.id)} className="h-8 w-8 text-muted-foreground hover:text-rose-600 hover:bg-rose-500/10">
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          <TabsContent value="managers" className="mt-0">
            <motion.div variants={itemVariants}>
              <Card className="border border-border/50 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" /> Management Hierarchy
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <Accordion type="single" collapsible className="w-full space-y-4">
                    {managers.map((manager) => {
                      const currentReports = getDirectReports(manager.name);
                      return (
                        <AccordionItem key={manager.id} value={manager.id} className="border border-border/50 rounded-xl px-4 data-[state=open]:bg-secondary/30 data-[state=open]:border-primary/20 transition-all">
                          <AccordionTrigger className="hover:no-underline py-4">
                            <div className="flex items-center justify-between w-full mr-4">
                              <div className="flex items-center space-x-4">
                                <Avatar className="w-10 h-10 border-2 border-background shadow-sm ring-2 ring-border/50">
                                  <AvatarFallback className="bg-primary text-primary-foreground font-bold">
                                    {(manager.name || 'M').split(' ').map(n => n[0]).join('')}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="text-left">
                                  <p className="font-semibold text-foreground">{manager.name}</p>
                                  <p className="text-xs text-muted-foreground">{manager.designation} • {manager.department}</p>
                                </div>
                              </div>
                              <Badge variant="outline" className="ml-auto">
                                {currentReports.length} Direct Reports
                              </Badge>
                            </div>
                          </AccordionTrigger>
                          <AccordionContent className="pb-4">
                            <div className="pl-6 border-l-2 border-border/50 ml-5 space-y-3 pt-2">
                              {currentReports.length > 0 ? (
                                currentReports.map(report => (
                                  <div key={report.id} className="flex items-center justify-between p-3 bg-background rounded-lg border border-border/50 hover:border-border transition-colors">
                                    <div className="flex items-center gap-3">
                                      <Avatar className="w-8 h-8">
                                        <AvatarFallback className="text-xs">{(report.name || 'U').split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                      </Avatar>
                                      <div>
                                        <p className="text-sm font-medium text-foreground">{report.name}</p>
                                        <p className="text-xs text-muted-foreground">{report.designation}</p>
                                      </div>
                                    </div>
                                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleOpenEdit(report)}>
                                      <Edit className="w-3.5 h-3.5 text-muted-foreground" />
                                    </Button>
                                  </div>
                                ))
                              ) : (
                                <div className="text-sm text-muted-foreground italic pl-2">
                                  No direct reports found
                                </div>
                              )}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      );
                    })}
                  </Accordion>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </AnimatePresence>
      </Tabs>
    </motion.div>
  );
}
