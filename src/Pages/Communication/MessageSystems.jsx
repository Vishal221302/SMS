"use client"

import React, { useState } from "react";
import { FaPlus, FaSearch, FaPaperPlane, FaComment, FaEnvelope, FaMobile, FaUsers, FaClock, FaCheckCircle, FaTimesCircle, FaEye, FaDownload, FaBell } from "react-icons/fa";

import { DashboardLayout } from "../DashboardLayout";

const Button = ({ children, onClick, className = "", variant = "default", size = "default", ...props }) => {
  const baseClasses = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  const variantClasses = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    outline: "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50",
    ghost: "bg-transparent hover:bg-gray-100 text-gray-700",
  };
  const sizeClasses = {
    default: "px-4 py-2 text-sm",
    sm: "px-3 py-1.5 text-xs",
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

const Input = ({ className = "", ...props }) => {
  return (
    <input
      className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  );
};

const Label = ({ children, className = "", ...props }) => {
  return (
    <label
      className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className}`}
      {...props}
    >
      {children}
    </label>
  );
};

const Dialog = ({ open, onOpenChange, children }) => {
  if (!open) return null;
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 bg-opacity-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {children}
      </div>
    </div>
  );
};

const DialogContent = ({ children, className = "" }) => {
  return <div className={`p-6 ${className}`}>{children}</div>;
};

const DialogHeader = ({ children }) => {
  return <div className="mb-4">{children}</div>;
};

const DialogTitle = ({ children }) => {
  return <h2 className="text-lg font-semibold">{children}</h2>;
};

const DialogDescription = ({ children }) => {
  return <p className="text-sm text-gray-500">{children}</p>;
};

const DialogFooter = ({ children }) => {
  return <div className="mt-6 flex justify-end space-x-2">{children}</div>;
};

const Select = ({ value, onValueChange, children, className = "", ...props }) => {
  return (
    <select
      value={value}
      onChange={(e) => onValueChange(e.target.value)}
      className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </select>
  );
};

const SelectTrigger = ({ children, className = "", ...props }) => {
  return (
    <div className={`relative ${className}`} {...props}>
      {children}
    </div>
  );
};

const SelectValue = ({ placeholder }) => {
  return <span>{placeholder}</span>;
};

const SelectContent = ({ children }) => {
  return (
    <div className="absolute z-50 min-w-[8rem] overflow-hidden rounded-md border border-gray-200 bg-white shadow-md animate-in fade-in-80">
      {children}
    </div>
  );
};

const SelectItem = ({ value, children }) => {
  return <option value={value}>{children}</option>;
};

const Textarea = ({ className = "", ...props }) => {
  return (
    <textarea
      className={`flex min-h-[80px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  );
};

const Badge = ({ children, variant = "default", className = "", ...props }) => {
  const variantClasses = {
    default: "bg-gray-100 text-gray-800",
    outline: "border border-gray-300 bg-white text-gray-700",
  };
  
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};

const Card = ({ children, className = "" }) => {
  return (
    <div className={`rounded-lg border border-gray-200 bg-white shadow-sm ${className}`}>
      {children}
    </div>
  );
};

const CardContent = ({ children, className = "" }) => {
  return (
    <div className={`p-6 ${className}`}>
      {children}
    </div>
  );
};

const Tabs = ({ defaultValue, children }) => {
  const [activeTab, setActiveTab] = useState(defaultValue);
  
  return (
    <div className="w-full">
      {React.Children.map(children, (child) => {
        if (child.type === TabsList) {
          return React.cloneElement(child, { activeTab, setActiveTab });
        } else if (child.type === TabsContent) {
          return React.cloneElement(child, { activeTab });
        }
        return child;
      })}
    </div>
  );
};

const TabsList = ({ children, activeTab, setActiveTab }) => {
  return (
    <div className="grid w-full grid-cols-2 gap-2 mb-4">
      {React.Children.map(children, (child) => {
        return React.cloneElement(child, { activeTab, setActiveTab });
      })}
    </div>
  );
};

const TabsTrigger = ({ value, children, activeTab, setActiveTab }) => {
  return (
    <button
      onClick={() => setActiveTab(value)}
      className={`py-2 px-4 rounded-md text-sm font-medium ${
        activeTab === value
          ? "bg-blue-600 text-white"
          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      }`}
    >
      {children}
    </button>
  );
};

const TabsContent = ({ value, children, activeTab }) => {
  if (activeTab !== value) return null;
  return <div className="space-y-4">{children}</div>;
};

const mockMessages = [
  {
    id: "1",
    subject: "School Closure Notification",
    content: "Due to severe weather conditions, school will remain closed tomorrow. Stay safe!",
    type: "sms",
    recipients: {
      type: "parents",
      groups: ["All Parents"],
      count: 245,
    },
    status: "sent",
    sentAt: "2024-01-15T08:30:00",
    deliveryStatus: {
      delivered: 240,
      failed: 3,
      pending: 2,
    },
    author: "Principal Office",
    template: "Emergency Alert",
  },
  {
    id: "2",
    subject: "Parent-Teacher Meeting Reminder",
    content:
      "This is a reminder that parent-teacher meetings for Grade 10 are scheduled for January 20th. Please confirm your attendance.",
    type: "email",
    recipients: {
      type: "parents",
      groups: ["Grade 10 Parents"],
      count: 45,
    },
    status: "sent",
    sentAt: "2024-01-12T14:00:00",
    deliveryStatus: {
      delivered: 42,
      failed: 1,
      pending: 2,
    },
    author: "Academic Office",
    template: "Meeting Reminder",
  },
  {
    id: "3",
    subject: "Assignment Submission Reminder",
    content: "Your math assignment is due tomorrow. Please submit it on time to avoid late penalties.",
    type: "notification",
    recipients: {
      type: "students",
      groups: ["Grade 9A", "Grade 9B"],
      count: 60,
    },
    status: "sent",
    sentAt: "2024-01-14T16:00:00",
    deliveryStatus: {
      delivered: 58,
      failed: 0,
      pending: 2,
    },
    author: "Math Department",
    template: "Assignment Reminder",
  },
];

const messageTemplates = [
  {
    id: "emergency",
    name: "Emergency Alert",
    subject: "Emergency Notification",
    content: "This is an emergency notification. Please follow the instructions provided by school authorities.",
  },
  {
    id: "meeting",
    name: "Meeting Reminder",
    subject: "Meeting Reminder",
    content: "This is a reminder about the upcoming meeting. Please confirm your attendance.",
  },
  {
    id: "assignment",
    name: "Assignment Reminder",
    subject: "Assignment Due Reminder",
    content: "This is a reminder that your assignment is due soon. Please submit it on time.",
  },
  {
    id: "event",
    name: "Event Notification",
    subject: "Upcoming Event",
    content: "We would like to inform you about an upcoming school event. Please mark your calendar.",
  },
];

const recipientGroups = {
  students: [
    "All Students",
    "Grade 9A",
    "Grade 9B",
    "Grade 10A",
    "Grade 10B",
    "Grade 11A",
    "Grade 11B",
    "Grade 12A",
    "Grade 12B",
  ],
  parents: ["All Parents", "Grade 9 Parents", "Grade 10 Parents", "Grade 11 Parents", "Grade 12 Parents"],
  teachers: ["All Teachers", "Primary Teachers", "Secondary Teachers", "Subject Teachers"],
};

const messageTypeConfig = {
  sms: { icon: FaMobile, label: "SMS", color: "bg-green-100 text-green-800" },
  email: { icon: FaEnvelope, label: "Email", color: "bg-blue-100 text-blue-800" },
  notification: { icon: FaBell, label: "Notification", color: "bg-purple-100 text-purple-800" },
};

const statusConfig = {
  draft: { color: "bg-gray-100 text-gray-800", label: "Draft" },
  sent: { color: "bg-green-100 text-green-800", label: "Sent" },
  scheduled: { color: "bg-blue-100 text-blue-800", label: "Scheduled" },
  failed: { color: "bg-red-100 text-red-800", label: "Failed" },
};

export default function MessagingSystem() {
  const [messages, setMessages] = useState(mockMessages);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isComposeDialogOpen, setIsComposeDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);

  const [formData, setFormData] = useState({
    subject: "",
    content: "",
    type: "email",
    recipientType: "parents",
    selectedGroups: [],
    template: "",
    scheduleDate: "",
  });

  const filteredMessages = messages.filter((message) => {
    const matchesSearch =
      message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || message.type === filterType;
    const matchesStatus = filterStatus === "all" || message.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleSendMessage = () => {
    const recipientCount = formData.selectedGroups.reduce((total, group) => {
      if (group === "All Students") return total + 500;
      if (group === "All Parents") return total + 450;
      if (group === "All Teachers") return total + 50;
      return total + 30; // Average per class/group
    }, 0);

    const newMessage = {
      id: Date.now().toString(),
      subject: formData.subject,
      content: formData.content,
      type: formData.type,
      recipients: {
        type: formData.recipientType,
        groups: formData.selectedGroups,
        count: recipientCount,
      },
      status: formData.scheduleDate ? "scheduled" : "sent",
      sentAt: formData.scheduleDate || new Date().toISOString(),
      deliveryStatus: {
        delivered: Math.floor(recipientCount * 0.95),
        failed: Math.floor(recipientCount * 0.02),
        pending: Math.floor(recipientCount * 0.03),
      },
      author: "Admin",
      template: formData.template,
    };

    setMessages([newMessage, ...messages]);
    setIsComposeDialogOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      subject: "",
      content: "",
      type: "email",
      recipientType: "parents",
      selectedGroups: [],
      template: "",
      scheduleDate: "",
    });
  };

  const handleTemplateSelect = (templateId) => {
    const template = messageTemplates.find((t) => t.id === templateId);
    if (template) {
      setFormData({
        ...formData,
        subject: template.subject,
        content: template.content,
        template: template.name,
      });
    }
  };

  const openViewDialog = (message) => {
    setSelectedMessage(message);
    setIsViewDialogOpen(true);
  };

  const getTotalRecipients = () => {
    return messages.reduce((total, message) => total + message.recipients.count, 0);
  };

  const getDeliveryRate = () => {
    const totalSent = messages.reduce((total, message) => total + message.deliveryStatus.delivered, 0);
    const totalMessages = messages.reduce((total, message) => total + message.recipients.count, 0);
    return totalMessages > 0 ? Math.round((totalSent / totalMessages) * 100) : 0;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Messaging System</h1>
            <p className="text-gray-600">Send messages to students, parents, and teachers</p>
          </div>
          <Button onClick={() => setIsComposeDialogOpen(true)} className="flex items-center gap-2">
            <FaPlus className="w-4 h-4" />
            Compose Message
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <FaComment className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Messages</p>
                  <p className="text-2xl font-bold">{messages.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <FaUsers className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Recipients Reached</p>
                  <p className="text-2xl font-bold">{getTotalRecipients()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <FaCheckCircle className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Delivery Rate</p>
                  <p className="text-2xl font-bold">{getDeliveryRate()}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <FaClock className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Scheduled</p>
                  <p className="text-2xl font-bold">{messages.filter((m) => m.status === "scheduled").length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search messages..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="sms">SMS</SelectItem>
              <SelectItem value="email">Email</SelectItem>
              <SelectItem value="notification">Notification</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="sent">Sent</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="scheduled">Scheduled</SelectItem>
              <SelectItem value="failed">Failed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Messages List */}
        <div className="space-y-4">
          {filteredMessages.map((message) => {
            const typeConfig = messageTypeConfig[message.type];
            const TypeIcon = typeConfig.icon;

            return (
              <Card key={message.id}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-lg font-semibold text-gray-900">{message.subject}</h3>
                        <div className="flex items-center gap-2">
                          <Badge className={typeConfig.color}>
                            <TypeIcon className="w-3 h-3 mr-1" />
                            {typeConfig.label}
                          </Badge>
                          <Badge className={statusConfig[message.status].color}>
                            {statusConfig[message.status].label}
                          </Badge>
                          {message.template && <Badge variant="outline">{message.template}</Badge>}
                        </div>
                      </div>

                      <p className="text-gray-600 line-clamp-2">{message.content}</p>

                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>By {message.author}</span>
                        <span>•</span>
                        <span>{new Date(message.sentAt).toLocaleDateString()}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <FaUsers className="w-3 h-3" />
                          {message.recipients.count} recipients
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <FaCheckCircle className="w-3 h-3 text-green-600" />
                          {message.deliveryStatus.delivered} delivered
                        </span>
                        {message.deliveryStatus.failed > 0 && (
                          <>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <FaTimesCircle className="w-3 h-3 text-red-600" />
                              {message.deliveryStatus.failed} failed
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => openViewDialog(message)}>
                        <FaEye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <FaDownload className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Compose Message Dialog */}
        <Dialog open={isComposeDialogOpen} onOpenChange={setIsComposeDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Compose Message</DialogTitle>
              <DialogDescription>Send messages to students, parents, or teachers</DialogDescription>
            </DialogHeader>

            <Tabs defaultValue="compose">
              <TabsList>
                <TabsTrigger value="compose">Compose</TabsTrigger>
                <TabsTrigger value="templates">Templates</TabsTrigger>
              </TabsList>

              <TabsContent value="compose" className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="message-type">Message Type</Label>
                    <Select
                      value={formData.type}
                      onValueChange={(value) => setFormData({ ...formData, type: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="sms">SMS</SelectItem>
                        <SelectItem value="notification">In-App Notification</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="recipient-type">Recipient Type</Label>
                    <Select
                      value={formData.recipientType}
                      onValueChange={(value) =>
                        setFormData({ ...formData, recipientType: value, selectedGroups: [] })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="students">Students</SelectItem>
                        <SelectItem value="parents">Parents</SelectItem>
                        <SelectItem value="teachers">Teachers</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>Select Groups</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2 max-h-32 overflow-y-auto">
                    {recipientGroups[formData.recipientType].map((group) => (
                      <label key={group} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={formData.selectedGroups.includes(group)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFormData({
                                ...formData,
                                selectedGroups: [...formData.selectedGroups, group],
                              });
                            } else {
                              setFormData({
                                ...formData,
                                selectedGroups: formData.selectedGroups.filter((g) => g !== group),
                              });
                            }
                          }}
                          className="rounded"
                        />
                        <span className="text-sm">{group}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Enter message subject"
                  />
                </div>

                <div>
                  <Label htmlFor="content">Message Content</Label>
                  <Textarea
                    id="content"
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    placeholder="Enter your message"
                    rows={6}
                  />
                  <p className="text-sm text-gray-500 mt-1">
                    {formData.type === "sms" && `${formData.content.length}/160 characters`}
                  </p>
                </div>

                <div>
                  <Label htmlFor="schedule">Schedule Send (Optional)</Label>
                  <Input
                    id="schedule"
                    type="datetime-local"
                    value={formData.scheduleDate}
                    onChange={(e) => setFormData({ ...formData, scheduleDate: e.target.value })}
                  />
                </div>
              </TabsContent>

              <TabsContent value="templates" className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  {messageTemplates.map((template) => (
                    <Card key={template.id} className="cursor-pointer hover:bg-gray-50">
                      <CardContent className="p-4" onClick={() => handleTemplateSelect(template.id)}>
                        <h4 className="font-semibold text-gray-900">{template.name}</h4>
                        <p className="text-sm text-gray-600 mt-1">{template.subject}</p>
                        <p className="text-sm text-gray-500 mt-2 line-clamp-2">{template.content}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsComposeDialogOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={handleSendMessage}
                disabled={!formData.subject || !formData.content || formData.selectedGroups.length === 0}
              >
                <FaPaperPlane className="w-4 h-4 mr-2" />
                {formData.scheduleDate ? "Schedule Message" : "Send Message"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* View Message Dialog */}
        <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Message Details</DialogTitle>
            </DialogHeader>

            {selectedMessage && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">{selectedMessage.subject}</h3>
                  <div className="flex items-center gap-2 mb-4">
                    <Badge className={messageTypeConfig[selectedMessage.type].color}>
                      {messageTypeConfig[selectedMessage.type].label}
                    </Badge>
                    <Badge className={statusConfig[selectedMessage.status].color}>
                      {statusConfig[selectedMessage.status].label}
                    </Badge>
                    {selectedMessage.template && <Badge variant="outline">{selectedMessage.template}</Badge>}
                  </div>
                </div>

                <div>
                  <Label>Message Content</Label>
                  <div className="mt-2 p-3 bg-gray-50 rounded-md">
                    <p className="text-gray-700 whitespace-pre-wrap">{selectedMessage.content}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <Label>Recipients</Label>
                    <p className="text-gray-700">{selectedMessage.recipients.groups.join(", ")}</p>
                    <p className="text-gray-500">{selectedMessage.recipients.count} total</p>
                  </div>
                  <div>
                    <Label>Sent Date</Label>
                    <p className="text-gray-700">{new Date(selectedMessage.sentAt).toLocaleString()}</p>
                  </div>
                </div>

                <div>
                  <Label>Delivery Status</Label>
                  <div className="grid grid-cols-3 gap-4 mt-2">
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">{selectedMessage.deliveryStatus.delivered}</p>
                      <p className="text-sm text-green-600">Delivered</p>
                    </div>
                    <div className="text-center p-3 bg-red-50 rounded-lg">
                      <p className="text-2xl font-bold text-red-600">{selectedMessage.deliveryStatus.failed}</p>
                      <p className="text-sm text-red-600">Failed</p>
                    </div>
                    <div className="text-center p-3 bg-yellow-50 rounded-lg">
                      <p className="text-2xl font-bold text-yellow-600">{selectedMessage.deliveryStatus.pending}</p>
                      <p className="text-sm text-yellow-600">Pending</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <DialogFooter>
              <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}