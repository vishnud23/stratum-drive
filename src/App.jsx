import React, { useState, useMemo, useEffect } from 'react';
import { Layout, ConfigProvider, theme, Grid, Drawer, message, Modal, Button } from 'antd';
import Sidebar from './components/Sidebar';
import TopHeader from './components/TopHeader';
import ListView from './components/ListView';
import GridView from './components/GridView';
import EmptyState from './components/EmptyState';
import UploadModal from './components/UploadModal';
import RenameModal from './components/RenameModal';
import PreviewModal from './components/PreviewModal';
import MoveModal from './components/MoveModal';
import AuthPage from './components/AuthPage';
import { apiService } from './services/api';

const { Content } = Layout;
const { useBreakpoint } = Grid;

// Helper to parse size strings like "2.4 MB" or "850 KB" to MB
const parseSize = (sizeStr) => {
  if (!sizeStr || sizeStr === '--') return 0;
  const num = parseFloat(sizeStr);
  if (sizeStr.includes('MB')) return num;
  if (sizeStr.includes('KB')) return num / 1024;
  if (sizeStr.includes('GB')) return num * 1024;
  return num;
};

function App() {
  const screens = useBreakpoint();
  const isMobile = !screens.md;
  
  const [collapsed, setCollapsed] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [view, setView] = useState('grid');
  const [activeSection, setActiveSection] = useState('all');
  const [searchValue, setSearchValue] = useState('');
  const [currentFolderId, setCurrentFolderId] = useState(null);
  
  // Auth State
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('stratum_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  // User-specific File States
  const [files, setFiles] = useState([]);
  const [trash, setTrash] = useState([]);
  
  // Load User Data Effect
  useEffect(() => {
    const fetchData = async () => {
      if (currentUser) {
        try {
          const fetchedFiles = await apiService.getFiles(currentUser.id, currentFolderId);
          setFiles(fetchedFiles);
          const fetchedTrash = await apiService.getTrash(currentUser.id);
          setTrash(fetchedTrash);
        } catch (error) {
          console.error('Failed to fetch data:', error);
          // Fallback to empty if backend is not yet connected
          setFiles([]);
          setTrash([]);
        }
      }
    };
    fetchData();
  }, [currentUser, currentFolderId]);


  const [recentIds, setRecentIds] = useState(() => {
    const saved = localStorage.getItem('stratum_recent_ids');
    return saved ? JSON.parse(saved) : [];
  });

  // Path stack for breadcrumbs
  const pathStack = useMemo(() => {
    const stack = [];
    let currentId = currentFolderId;
    while (currentId) {
      const folder = files.find(f => f.id === currentId);
      if (folder) {
        stack.unshift(folder);
        currentId = folder.parentId;
      } else {
        break;
      }
    }
    return stack;
  }, [currentFolderId, files]);

  // Modal States
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [renameFile, setRenameFile] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);
  const [moveFile, setMoveFile] = useState(null);

  useEffect(() => {
    localStorage.setItem('stratum_recent_ids', JSON.stringify(recentIds));
  }, [recentIds]);

  // Derived Storage Stats
  const storageStats = useMemo(() => {
    const totalGB = 50;
    const usedMB = files.reduce((acc, file) => acc + parseSize(file.size), 0);
    const usedGB = (usedMB / 1024).toFixed(2);
    const percentage = ((usedGB / totalGB) * 100).toFixed(1);
    
    return {
      total: totalGB,
      used: usedGB,
      percentage: percentage
    };
  }, [files]);

  // Handlers
  const toggleSidebar = () => {
    if (isMobile) {
      setDrawerVisible(!drawerVisible);
    } else {
      setCollapsed(!collapsed);
    }
  };

  const handleFileClick = (file) => {
    if (file.type === 'folder') {
      setCurrentFolderId(file.id);
      return;
    }
    
    setRecentIds((prev) => {
      const filtered = prev.filter(id => id !== file.id);
      return [file.id, ...filtered].slice(0, 20); // Keep last 20
    });
    setPreviewFile(file);
  };

  const handleAction = async (type, file) => {
    switch (type) {
      case 'preview':
        setPreviewFile(file);
        break;
      case 'download':
        handleDownload(file);
        break;
      case 'share':
        const url = `https://stratum.drive/share/${Math.random().toString(36).substring(7)}`;
        Modal.success({
          title: 'File Share Link Generated',
          content: (
            <div>
              <p>Your file share link is ready:</p>
              <code style={{ background: '#f1f5f9', padding: '4px 8px', borderRadius: '4px', wordBreak: 'break-all' }}>{url}</code>
              <p style={{ marginTop: '12px', fontSize: '12px', color: '#64748B' }}>Link copied to clipboard (simulated).</p>
            </div>
          ),
        });
        break;
      case 'rename':
        setRenameFile(file);
        break;
      case 'move':
        setMoveFile(file);
        break;
      case 'delete':
        try {
          await apiService.deleteFile(file.id);
          setFiles(prev => prev.filter(f => f.id !== file.id));
          setTrash(prev => [file, ...prev]);
          message.success(`${file.name} moved to trash`);
        } catch (error) {
          message.error('Delete failed: ' + error.message);
        }
        break;
      case 'restore':
        try {
          await apiService.restoreFile(file.id);
          setTrash(prev => prev.filter(f => f.id !== file.id));
          setFiles(prev => [file, ...prev]);
          message.success(`${file.name} restored`);
        } catch (error) {
          message.error('Restore failed: ' + error.message);
        }
        break;
      case 'delete-perm':
        try {
          await apiService.deleteFile(file.id); // Permanently delete in backend
          setTrash(prev => prev.filter(f => f.id !== file.id));
          message.success(`${file.name} permanently deleted`);
        } catch (error) {
          message.error('Permanent delete failed: ' + error.message);
        }
        break;
      default:
        console.log('Action:', type, file);
    }
  };

  const handleUpload = async (fileObject) => {
    try {
      const uploadedFile = await apiService.uploadFile(currentUser.id, currentFolderId, fileObject);
      setFiles(prev => [uploadedFile, ...prev]);
      setIsUploadModalOpen(false);
    } catch (error) {
      message.error('Upload failed: ' + error.message);
      throw error; // Let UploadModal handle the error state
    }
  };

  const handleRename = async (id, newName) => {
    try {
      await apiService.renameFile(id, newName);
      setFiles(prev => prev.map(f => f.id === id ? { ...f, name: newName } : f));
      setTrash(prev => prev.map(f => f.id === id ? { ...f, name: newName } : f));
      setRenameFile(null);
      message.success('File renamed successfully');
    } catch (error) {
      message.error('Rename failed: ' + error.message);
    }
  };

  const handleMove = (fileId, targetFolderId) => {
    setFiles(prev => prev.map(f => f.id === fileId ? { ...f, parentId: targetFolderId } : f));
    const targetFolder = files.find(f => f.id === targetFolderId);
    message.success(`Moved to ${targetFolder.name}`);
    setMoveFile(null);
  };

  const handleBreadcrumbClick = (id) => {
    setCurrentFolderId(id);
  };

  const handleLogin = async (email, password) => {
    try {
      const user = await apiService.login(email, password);
      setCurrentUser(user);
      localStorage.setItem('stratum_current_user', JSON.stringify(user));
      message.success(`Welcome back, ${user.name}!`);
    } catch (error) {
      message.error('Login failed: ' + error.message);
    }
  };

  const handleRegister = async (name, email, password) => {
    try {
      const newUser = await apiService.register({ name, email, password });
      setCurrentUser(newUser);
      localStorage.setItem('stratum_current_user', JSON.stringify(newUser));
      message.success('Account created successfully!');
    } catch (error) {
      message.error('Registration failed: ' + error.message);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('stratum_current_user');
    message.info('Logged out successfully');
  };

  const handleDownload = (file) => {
    const content = `Mock content for ${file.name}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = file.name.includes('.') ? file.name : `${file.name}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    message.info(`Downloading ${file.name}...`);
  };

  // Filtering Logic
  const filteredFiles = useMemo(() => {
    let baseFiles = [];
    switch (activeSection) {
      case 'all':
        // Only show files/folders in the current directory
        baseFiles = files.filter(f => f.parentId === currentFolderId);
        break;
      case 'recent':
        baseFiles = recentIds.map(id => files.find(f => f.id === id)).filter(Boolean);
        break;
      case 'shared':
        baseFiles = files.filter(f => f.shared);
        break;
      case 'trash':
        baseFiles = trash;
        break;
      default:
        baseFiles = files.filter(f => f.parentId === currentFolderId);
    }

    if (searchValue) {
      const lowerSearch = searchValue.toLowerCase();
      // Search globally when searching
      return files.filter(f => f.name.toLowerCase().includes(lowerSearch));
    }

    return baseFiles;
  }, [files, trash, recentIds, activeSection, searchValue, currentFolderId]);

  const folders = useMemo(() => files.filter(f => f.type === 'folder'), [files]);

  const sectionTitle = {
    all: 'My Drive',
    recent: 'Recent Files',
    shared: 'Shared with Me',
    trash: 'Trash'
  }[activeSection];

  if (!currentUser) {
    return (
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: '#38BDF8',
            borderRadius: 12,
            fontFamily: "'Inter', sans-serif",
          },
        }}
      >
        <AuthPage onLogin={handleLogin} onRegister={handleRegister} />
      </ConfigProvider>
    );
  }

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#38BDF8',
          borderRadius: 12,
          fontFamily: "'Inter', sans-serif",
        },
      }}
    >
      <Layout style={{ minHeight: '100vh' }}>
        {isMobile ? (
          <Drawer
            placement="left"
            onClose={() => setDrawerVisible(false)}
            open={drawerVisible}
            styles={{ body: { padding: 0 } }}
            width={260}
            closable={false}
          >
            <Sidebar 
              collapsed={false} 
              activeSection={activeSection} 
              onSectionChange={(key) => { setActiveSection(key); setDrawerVisible(false); }} 
              searchValue={searchValue}
              onSearchChange={setSearchValue}
              storageStats={storageStats}
              onLogout={handleLogout}
              currentUser={currentUser}
            />
          </Drawer>
        ) : (
          <Sidebar 
            collapsed={collapsed} 
            activeSection={activeSection} 
            onSectionChange={setActiveSection} 
            searchValue={searchValue}
            onSearchChange={setSearchValue}
            storageStats={storageStats}
            onLogout={handleLogout}
            currentUser={currentUser}
          />
        )}
        
        <Layout 
          style={{ 
            marginLeft: isMobile ? 0 : (collapsed ? 80 : 260), 
            transition: 'all 0.2s',
            backgroundColor: '#F8FAFC'
          }}
        >
          <TopHeader 
            collapsed={isMobile ? !drawerVisible : collapsed} 
            setCollapsed={toggleSidebar} 
            view={view}
            setView={setView}
            onUploadClick={() => setIsUploadModalOpen(true)}
            pathStack={pathStack}
            onBreadcrumbClick={handleBreadcrumbClick}
            currentUser={currentUser}
          />
          
          <Content style={{ padding: '24px', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                {searchValue ? `Search results for "${searchValue}"` : sectionTitle}
              </h1>
              {activeSection === 'trash' && trash.length > 0 && (
                <Button 
                  danger 
                  type="text" 
                  onClick={() => {
                    Modal.confirm({
                      title: 'Are you sure you want to empty the trash?',
                      content: 'This action cannot be undone.',
                      okText: 'Empty Trash',
                      cancelText: 'Cancel',
                      onOk: () => {
                        setTrash([]);
                        message.success('Trash emptied');
                      }
                    });
                  }}
                >
                  Empty Trash
                </Button>
              )}
            </div>

            {filteredFiles.length === 0 ? (
              <EmptyState 
                title={activeSection === 'trash' ? 'Your trash is empty' : 'Your drive is empty'}
                description={activeSection === 'trash' 
                  ? 'Items you delete will show up here. You can restore them anytime.' 
                  : 'Drag and drop files here or use the upload button to get started.'}
                onBtnClick={activeSection === 'trash' ? null : () => setIsUploadModalOpen(true)}
                btnText="Upload Files"
              />
            ) : (
              <>
                {view === 'list' ? (
                  <ListView 
                    data={filteredFiles} 
                    onAction={handleAction} 
                    onFileClick={handleFileClick}
                    inTrash={activeSection === 'trash'}
                  />
                ) : (
                  <GridView 
                    data={filteredFiles} 
                    onAction={handleAction} 
                    onFileClick={handleFileClick}
                    inTrash={activeSection === 'trash'}
                  />
                )}
              </>
            )}
          </Content>
        </Layout>

        <UploadModal 
          open={isUploadModalOpen} 
          onCancel={() => setIsUploadModalOpen(false)} 
          onUpload={handleUpload}
        />
        <RenameModal 
          open={!!renameFile} 
          file={renameFile} 
          onCancel={() => setRenameFile(null)} 
          onRename={handleRename} 
        />
        <PreviewModal 
          open={!!previewFile} 
          file={previewFile} 
          onCancel={() => setPreviewFile(null)} 
          onAction={handleAction}
        />
        <MoveModal
          open={!!moveFile}
          file={moveFile}
          folders={folders}
          onCancel={() => setMoveFile(null)}
          onMove={handleMove}
        />
      </Layout>
    </ConfigProvider>
  );
}

export default App;
