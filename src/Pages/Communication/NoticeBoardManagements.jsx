import { useState } from "react";
import {
  Plus,
  Search,
  Eye,
  Edit,
  Trash2,
  Pin,
  Calendar,
  Users,
  AlertCircle,
  Info,
  CheckCircle,
  Clock,
  Send,
} from "lucide-react";
import { DashboardLayout } from "../DashboardLayout";

const NoticeBoard = () => {
  // Notice interface
  const noticeTypes = [
    { value: "urgent", label: "Urgent", color: "bg-red-100 text-red-800", icon: AlertCircle },
    { value: "general", label: "General", color: "bg-blue-100 text-blue-800", icon: Info },
    { value: "academic", label: "Academic", color: "bg-green-100 text-green-800", icon: CheckCircle },
    { value: "event", label: "Event", color: "bg-purple-100 text-purple-800", icon: Calendar },
  ];

  const priorityColors = {
    high: "bg-red-100 text-red-800",
    medium: "bg-yellow-100 text-yellow-800",
    low: "bg-green-100 text-green-800",
  };

  const statusColors = {
    draft: "bg-gray-100 text-gray-800",
    published: "bg-green-100 text-green-800",
    expired: "bg-red-100 text-red-800",
  };

  // Mock data
  const mockNotices = [
    {
      id: "1",
      title: "School Closure Due to Weather",
      content:
        "Due to severe weather conditions, the school will remain closed tomorrow. All classes and activities are cancelled.",
      type: "urgent",
      priority: "high",
      targetAudience: ["students", "parents", "teachers"],
      author: "Principal Office",
      createdAt: "2024-01-15",
      expiryDate: "2024-01-16",
      status: "published",
      isPinned: true,
      views: 245,
    },
    {
      id: "2",
      title: "Parent-Teacher Meeting Schedule",
      content:
        "Parent-teacher meetings for Grade 10 will be held on January 20th from 9 AM to 4 PM. Please book your slots in advance.",
      type: "academic",
      priority: "medium",
      targetAudience: ["parents", "teachers"],
      author: "Academic Office",
      createdAt: "2024-01-10",
      expiryDate: "2024-01-21",
      status: "published",
      isPinned: false,
      views: 156,
    },
    {
      id: "3",
      title: "Annual Sports Day Registration",
      content:
        "Registration for Annual Sports Day is now open. Students can register for various events through the sports department.",
      type: "event",
      priority: "medium",
      targetAudience: ["students", "parents"],
      author: "Sports Department",
      createdAt: "2024-01-08",
      expiryDate: "2024-02-15",
      status: "published",
      isPinned: false,
      views: 89,
    },
  ];

  // State
  const [notices, setNotices] = useState(mockNotices);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    type: "general",
    priority: "medium",
    targetAudience: [],
    expiryDate: "",
  });

  // Filter notices
  const filteredNotices = notices.filter((notice) => {
    const matchesSearch =
      notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      notice.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || notice.type === filterType;
    const matchesStatus = filterStatus === "all" || notice.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  // Handlers
  const handleAddNotice = () => {
    const newNotice = {
      id: Date.now().toString(),
      ...formData,
      author: "Admin",
      createdAt: new Date().toISOString().split("T")[0],
      status: "published",
      isPinned: false,
      views: 0,
    };
    setNotices([newNotice, ...notices]);
    setIsAddDialogOpen(false);
    resetForm();
  };

  const handleEditNotice = () => {
    if (!selectedNotice) return;
    const updatedNotices = notices.map((notice) =>
      notice.id === selectedNotice.id ? { ...notice, ...formData } : notice
    );
    setNotices(updatedNotices);
    setIsViewDialogOpen(false);
    setIsEditMode(false);
    resetForm();
  };

  const handleDeleteNotice = (id) => {
    setNotices(notices.filter((notice) => notice.id !== id));
  };

  const handleTogglePin = (id) => {
    setNotices(
      notices.map((notice) =>
        notice.id === id ? { ...notice, isPinned: !notice.isPinned } : notice
      )
    );
  };

  const resetForm = () => {
    setFormData({
      title: "",
      content: "",
      type: "general",
      priority: "medium",
      targetAudience: [],
      expiryDate: "",
    });
  };

  const openViewDialog = (notice) => {
    setSelectedNotice(notice);
    setIsViewDialogOpen(true);
    setIsEditMode(false);
  };

  const openEditDialog = (notice) => {
    setSelectedNotice(notice);
    setFormData({
      title: notice.title,
      content: notice.content,
      type: notice.type,
      priority: notice.priority,
      targetAudience: notice.targetAudience,
      expiryDate: notice.expiryDate,
    });
    setIsViewDialogOpen(true);
    setIsEditMode(true);
  };

  const getTypeConfig = (type) => {
    return noticeTypes.find((t) => t.value === type) || noticeTypes[1];
  };

  // Custom components
  const Badge = ({ children, className, ...props }) => {
    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}
        {...props}
      >
        {children}
      </span>
    );
  };

  const Card = ({ children, className, ...props }) => {
    return (
      <div
        className={`bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  };

  const CardContent = ({ children, className }) => {
    return <div className={`p-6 ${className}`}>{children}</div>;
  };

  const Dialog = ({ children, open, onOpenChange }) => {
    if (!open) return null;
    return (
      <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          {children}
        </div>
      </div>
    );
  };

  const DialogHeader = ({ children }) => {
    return <div className="border-b px-6 py-4">{children}</div>;
  };

  const DialogTitle = ({ children }) => {
    return <h3 className="text-lg font-semibold">{children}</h3>;
  };

  const DialogDescription = ({ children }) => {
    return <p className="text-sm text-gray-500 mt-1">{children}</p>;
  };

  const DialogContent = ({ children }) => {
    return <div className="p-6 space-y-4">{children}</div>;
  };

  const DialogFooter = ({ children }) => {
    return <div className="border-t px-6 py-4 flex justify-end gap-2">{children}</div>;
  };

  const Button = ({ children, className, variant = "default", size = "default", ...props }) => {
    const baseClasses = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
    const variantClasses = {
      default: "bg-blue-600 text-white hover:bg-blue-700",
      outline: "border border-gray-300 bg-white hover:bg-gray-50",
      ghost: "hover:bg-gray-100",
      destructive: "bg-red-600 text-white hover:bg-red-700",
    };
    const sizeClasses = {
      default: "h-10 py-2 px-4",
      sm: "h-9 px-3 rounded-md",
      lg: "h-11 px-8 rounded-md",
    };

    return (
      <button
        className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  };

  const Input = ({ className, ...props }) => {
    return (
      <input
        className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        {...props}
      />
    );
  };

  const Textarea = ({ className, ...props }) => {
    return (
      <textarea
        className={`flex min-h-[80px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        {...props}
      />
    );
  };

  const Label = ({ children, ...props }) => {
    return (
      <label className="block text-sm font-medium text-gray-700 mb-1" {...props}>
        {children}
      </label>
    );
  };

  const Select = ({ children, value, onValueChange }) => {
    return (
      <select
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {children}
      </select>
    );
  };

  const SelectTrigger = ({ children, className }) => {
    return (
      <div className={`flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ${className}`}>
        {children}
      </div>
    );
  };

  const SelectContent = ({ children }) => {
    return <div className="absolute z-50 min-w-[8rem] overflow-hidden rounded-md border bg-white shadow-md">{children}</div>;
  };

  const SelectItem = ({ children, value }) => {
    return <option value={value}>{children}</option>;
  };

    return (
      <DashboardLayout>
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notice Board</h1>
          <p className="text-gray-600">Manage school announcements and notices</p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Post Notice
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Info className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Notices</p>
                <p className="text-2xl font-bold">{notices.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Published</p>
                <p className="text-2xl font-bold">{notices.filter((n) => n.status === "published").length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Draft</p>
                <p className="text-2xl font-bold">{notices.filter((n) => n.status === "draft").length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Pin className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Pinned</p>
                <p className="text-2xl font-bold">{notices.filter((n) => n.isPinned).length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search notices..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="w-full sm:w-48">
          <Label>Filter by type</Label>
          <Select value={filterType} onValueChange={setFilterType}>
            <option value="all">All Types</option>
            {noticeTypes.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </Select>
        </div>
        <div className="w-full sm:w-48">
          <Label>Filter by status</Label>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="expired">Expired</option>
          </Select>
        </div>
      </div>

      {/* Notices List */}
      <div className="space-y-4">
        {filteredNotices.map((notice) => {
          const typeConfig = getTypeConfig(notice.type);
          const TypeIcon = typeConfig.icon;

          return (
            <Card key={notice.id} className={notice.isPinned ? "border-blue-200 bg-blue-50/30" : ""}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3 flex-wrap">
                      {notice.isPinned && <Pin className="w-4 h-4 text-blue-600" />}
                      <h3 className="text-lg font-semibold text-gray-900">{notice.title}</h3>
                      <div className="flex items-center gap-2">
                        <Badge className={typeConfig.color}>
                          <TypeIcon className="w-3 h-3 mr-1" />
                          {typeConfig.label}
                        </Badge>
                        <Badge className={priorityColors[notice.priority]}>{notice.priority}</Badge>
                        <Badge className={statusColors[notice.status]}>{notice.status}</Badge>
                      </div>
                    </div>

                    <p className="text-gray-600 line-clamp-2">{notice.content}</p>

                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>By {notice.author}</span>
                      <span>•</span>
                      <span>{notice.createdAt}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {notice.views} views
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {notice.targetAudience.join(", ")}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleTogglePin(notice.id)}
                      className={notice.isPinned ? "text-blue-600" : ""}
                    >
                      <Pin className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => openViewDialog(notice)}>
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => openEditDialog(notice)}>
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteNotice(notice.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Add/Edit Notice Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Post New Notice</DialogTitle>
            <DialogDescription>
              Create a new announcement for students, parents, and teachers.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label htmlFor="title">Notice Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Enter notice title"
              />
            </div>

            <div>
              <Label htmlFor="content">Notice Content</Label>
              <Textarea
                id="content"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Enter notice content"
                rows={6}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="type">Notice Type</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) => setFormData({ ...formData, type: value })}
                >
                  {noticeTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </Select>
              </div>

              <div>
                <Label htmlFor="priority">Priority</Label>
                <Select
                  value={formData.priority}
                  onValueChange={(value) => setFormData({ ...formData, priority: value })}
                >
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="audience">Target Audience</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {["students", "parents", "teachers", "staff"].map((audience) => (
                  <label key={audience} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.targetAudience.includes(audience)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFormData({
                            ...formData,
                            targetAudience: [...formData.targetAudience, audience],
                          });
                        } else {
                          setFormData({
                            ...formData,
                            targetAudience: formData.targetAudience.filter((a) => a !== audience),
                          });
                        }
                      }}
                      className="rounded"
                    />
                    <span className="capitalize">{audience}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <Label htmlFor="expiry">Expiry Date</Label>
              <Input
                id="expiry"
                type="date"
                value={formData.expiryDate}
                onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddNotice}>
              <Send className="w-4 h-4 mr-2" />
              Post Notice
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View/Edit Notice Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{isEditMode ? "Edit Notice" : "View Notice"}</DialogTitle>
            <DialogDescription>
              {isEditMode ? "Update notice details" : "Notice details and information"}
            </DialogDescription>
          </DialogHeader>

          {selectedNotice && (
            <div className="space-y-4">
              {isEditMode ? (
                <>
                  <div>
                    <Label htmlFor="edit-title">Notice Title</Label>
                    <Input
                      id="edit-title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="edit-content">Notice Content</Label>
                    <Textarea
                      id="edit-content"
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      rows={6}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Notice Type</Label>
                      <Select
                        value={formData.type}
                        onValueChange={(value) => setFormData({ ...formData, type: value })}
                      >
                        {noticeTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </Select>
                    </div>

                    <div>
                      <Label>Priority</Label>
                      <Select
                        value={formData.priority}
                        onValueChange={(value) => setFormData({ ...formData, priority: value })}
                      >
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </Select>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{selectedNotice.title}</h3>
                    <div className="flex items-center gap-2 mb-4">
                      <Badge className={getTypeConfig(selectedNotice.type).color}>
                        {getTypeConfig(selectedNotice.type).label}
                      </Badge>
                      <Badge className={priorityColors[selectedNotice.priority]}>
                        {selectedNotice.priority}
                      </Badge>
                      <Badge className={statusColors[selectedNotice.status]}>
                        {selectedNotice.status}
                      </Badge>
                    </div>
                  </div>

                  <div>
                    <Label>Content</Label>
                    <div className="mt-2 p-3 bg-gray-50 rounded-md">
                      <p className="text-gray-700 whitespace-pre-wrap">{selectedNotice.content}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <Label>Author</Label>
                      <p className="text-gray-700">{selectedNotice.author}</p>
                    </div>
                    <div>
                      <Label>Created Date</Label>
                      <p className="text-gray-700">{selectedNotice.createdAt}</p>
                    </div>
                    <div>
                      <Label>Target Audience</Label>
                      <p className="text-gray-700">{selectedNotice.targetAudience.join(", ")}</p>
                    </div>
                    <div>
                      <Label>Views</Label>
                      <p className="text-gray-700">{selectedNotice.views}</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
              {isEditMode ? "Cancel" : "Close"}
            </Button>
            {isEditMode ? (
              <Button onClick={handleEditNotice}>Save Changes</Button>
            ) : (
              <Button onClick={() => setIsEditMode(true)}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Notice
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
            </div>
            </DashboardLayout>
  );
};

export default NoticeBoard;