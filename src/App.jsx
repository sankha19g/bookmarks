import { useState } from 'react';
import Navbar from './Navbar';
import './Grid.css';

const DEFAULT_IMG = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400';

const Workspace = ({ title, subtitle, boxes, setBoxes, currentFolderId, setCurrentFolderId, sidebarItems }) => {
  const [editingBox, setEditingBox] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectionMode, setSelectionMode] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [showMoveModal, setShowMoveModal] = useState(false);

  const currentFolder = boxes.find(b => b.id === currentFolderId);

  const addBox = () => {
    const nextId = boxes.length > 0 ? Math.max(...boxes.map(b => b.id)) + 1 : 1;
    setBoxes([...boxes, { 
      id: nextId, 
      title: `Item ${nextId}`, 
      desc: 'Dynamically added',
      img: 'https://images.unsplash.com/photo-1614850523296-d8c1af03d400?auto=format&fit=crop&q=80&w=400',
      type: 'item',
      parentId: currentFolderId,
      category: activeCategory !== 'All' ? activeCategory : undefined
    }]);
  };

  const addFolder = () => {
    const nextId = boxes.length > 0 ? Math.max(...boxes.map(b => b.id)) + 1 : 1;
    setBoxes([...boxes, { 
      id: nextId, 
      title: `New Folder ${nextId}`, 
      desc: 'Empty folder',
      img: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=400',
      type: 'folder',
      parentId: currentFolderId,
      category: activeCategory !== 'All' ? activeCategory : undefined
    }]);
  };

  const deleteBox = (id, e) => {
    if (e) e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this item?')) {
      const remaining = boxes.filter(b => b.id !== id);
      const childrenIds = boxes.filter(b => b.parentId === id).map(b => b.id);
      setBoxes(remaining.filter(b => !childrenIds.includes(b.id)));
      if (currentFolderId === id) {
        setCurrentFolderId(null);
      }
    }
  };

  const deleteSelected = () => {
    if (window.confirm(`Are you sure you want to delete ${selectedIds.length} items?`)) {
      let allToDelete = [...selectedIds];
      selectedIds.forEach(id => {
        const recursion = (parentId) => {
          const children = boxes.filter(b => b.parentId === parentId);
          children.forEach(child => {
            allToDelete.push(child.id);
            recursion(child.id);
          });
        };
        recursion(id);
      });
      const remaining = boxes.filter(b => !allToDelete.includes(b.id));
      setBoxes(remaining);
      setSelectedIds([]);
      setSelectionMode(false);
    }
  };

  const moveSelected = (targetParentId, targetCategory) => {
    const updatedBoxes = boxes.map(box => {
      if (selectedIds.includes(box.id)) {
        return { 
          ...box, 
          parentId: targetParentId !== undefined ? targetParentId : box.parentId,
          category: targetCategory !== undefined ? targetCategory : box.category
        };
      }
      return box;
    });
    setBoxes(updatedBoxes);
    setSelectedIds([]);
    setSelectionMode(false);
    setShowMoveModal(false);
  };

  const toggleSelection = (id, e) => {
    if (e) e.stopPropagation();
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleEdit = (box, e) => {
    if (e) e.stopPropagation();
    setEditingBox({ ...box });
    setShowModal(true);
  };

  const saveEdit = () => {
    setBoxes(boxes.map(b => b.id === editingBox.id ? editingBox : b));
    setShowModal(false);
  };

  const openFolder = (id) => {
    if (selectionMode) {
      toggleSelection(id);
      return;
    }
    setCurrentFolderId(id);
  };

  const goBack = () => {
    if (currentFolder) {
      setCurrentFolderId(currentFolder.parentId);
    }
  };

  let filteredBoxes = boxes.filter(box => box.parentId === currentFolderId);
  if (sidebarItems && activeCategory !== 'All') {
    filteredBoxes = filteredBoxes.filter(box => box.category === activeCategory);
  }

  const allFolders = boxes.filter(b => b.type === 'folder' && !selectedIds.includes(b.id));

  return (
    <>
      <main style={{ padding: '0', display: 'flex', minHeight: 'calc(100vh - 68px)' }}>
        {sidebarItems && (
          <aside style={{
            width: '260px',
            borderRight: '1px solid rgba(255,255,255,0.08)',
            padding: '2.5rem 1.5rem',
            background: 'rgba(255,255,255,0.01)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
            flexShrink: 0
          }}>
            <h2 style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.3)', marginBottom: '1rem', paddingLeft: '1rem' }}>
              Categories
            </h2>
            <button 
              onClick={() => setActiveCategory('All')}
              className="btn-secondary"
              style={{
                width: '100%',
                justifyContent: 'flex-start',
                padding: '0.85rem 1.25rem',
                borderRadius: '12px',
                border: activeCategory === 'All' ? '1px solid rgba(124,58,237,0.4)' : '1px solid transparent',
                background: activeCategory === 'All' ? 'rgba(124,58,237,0.12)' : 'transparent',
                color: activeCategory === 'All' ? '#a78bfa' : 'var(--color-text-secondary)',
                fontSize: '0.9rem'
              }}
            >
              <span style={{ marginRight: '10px' }}>🏠</span> All Items
            </button>
            {sidebarItems.map(item => (
              <button 
                key={item}
                onClick={() => setActiveCategory(item)}
                className="btn-secondary"
                style={{
                  width: '100%',
                  justifyContent: 'flex-start',
                  padding: '0.85rem 1.25rem',
                  borderRadius: '12px',
                  border: activeCategory === item ? '1px solid rgba(124,58,237,0.4)' : '1px solid transparent',
                  background: activeCategory === item ? 'rgba(124,58,237,0.12)' : 'transparent',
                  color: activeCategory === item ? '#a78bfa' : 'var(--color-text-secondary)',
                  fontSize: '0.9rem'
                }}
              >
                {item}
              </button>
            ))}
          </aside>
        )}

        <div style={{ flex: 1, padding: '2.5rem 3rem', overflowY: 'auto' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '3rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              {currentFolderId !== null && (
                <button 
                  onClick={goBack}
                  className="btn-ghost"
                  style={{
                    borderRadius: '50%',
                    width: '44px',
                    height: '44px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0',
                    fontSize: '1.2rem',
                    background: 'rgba(255,255,255,0.05)'
                  }}
                >
                  ←
                </button>
              )}
              <div>
                <h1 style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.03em', background: 'linear-gradient(to bottom, #fff, rgba(255,255,255,0.7))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  {currentFolder ? currentFolder.title : title}
                </h1>
                <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.95rem', marginTop: '0.25rem' }}>
                  {currentFolder ? currentFolder.desc : subtitle}
                </p>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
              {selectedIds.length > 0 && (
                <>
                  <button 
                    onClick={() => setShowMoveModal(true)}
                    className="btn-secondary"
                    style={{
                      borderRadius: '12px',
                      padding: '0.75rem 1.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      border: '1px solid rgba(96, 165, 250, 0.4)',
                      background: 'rgba(96, 165, 250, 0.1)',
                      color: '#60a5fa'
                    }}
                  >
                    📦 Move
                  </button>
                  <button 
                    onClick={deleteSelected}
                    className="btn-primary"
                    style={{
                      borderRadius: '12px',
                      padding: '0.75rem 1.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                      boxShadow: '0 8px 20px rgba(239,68,68,0.25)'
                    }}
                  >
                    🗑️ Delete ({selectedIds.length})
                  </button>
                </>
              )}
              
              <button 
                onClick={() => {
                  setSelectionMode(!selectionMode);
                  setSelectedIds([]);
                }}
                className="btn-secondary"
                style={{
                  borderRadius: '12px',
                  padding: '0.75rem 1.5rem',
                  borderColor: selectionMode ? 'rgba(37,99,235,0.4)' : 'rgba(255,255,255,0.1)',
                  background: selectionMode ? 'rgba(37,99,235,0.1)' : 'rgba(255,255,255,0.05)',
                  color: selectionMode ? '#60a5fa' : '#fff'
                }}
              >
                {selectionMode ? '✕ Cancel' : '⚙️ Select'}
              </button>

              {!selectionMode && (
                <>
                  <button 
                    onClick={addBox}
                    className="btn-primary"
                    style={{
                      borderRadius: '12px',
                      padding: '0.75rem 1.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                  >
                    <span>+</span> Add Box
                  </button>
                  <button 
                    onClick={addFolder}
                    className="btn-secondary"
                    style={{
                      borderRadius: '12px',
                      padding: '0.75rem 1.5rem'
                    }}
                  >
                    <span>📁</span> Add Folder
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="grid">
            {filteredBoxes.map((box) => {
              const isSelected = selectedIds.includes(box.id);
              return (
                <article 
                  key={box.id} 
                  className={`glass-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => box.type === 'folder' ? openFolder(box.id) : (selectionMode ? toggleSelection(box.id) : null)}
                  style={{
                    '--card-glow': box.type === 'folder' ? 'rgba(37,99,235,0.25)' : 'rgba(124,58,237,0.25)',
                    padding: '0',
                    justifyContent: 'flex-start',
                    alignItems: 'stretch',
                    textAlign: 'left',
                    cursor: (box.type === 'folder' || selectionMode) ? 'pointer' : 'default',
                    border: isSelected ? '2px solid #d4af37' : '1px solid rgba(212, 175, 55, 0.3)',
                    transform: isSelected ? 'scale(0.97)' : 'none',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                >
                  <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
                    {box.category && (
                      <div style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        background: 'rgba(13, 13, 26, 0.6)',
                        backdropFilter: 'blur(12px)',
                        padding: '4px 10px',
                        borderRadius: '6px',
                        fontSize: '0.6rem',
                        fontWeight: 800,
                        color: '#fff',
                        zIndex: 4,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        border: '1px solid rgba(255,255,255,0.1)'
                      }}>
                        {box.category}
                      </div>
                    )}
                    <img 
                      src={box.img} 
                      alt={box.title} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: (box.type === 'folder' || isSelected) ? 0.6 : 1, transition: 'transform 0.5s' }}
                    />
                    
                    {selectionMode && (
                      <div style={{
                        position: 'absolute',
                        top: '12px',
                        left: box.category ? 'auto' : '12px',
                        right: box.category ? '12px' : 'auto',
                        width: '26px',
                        height: '26px',
                        borderRadius: '8px',
                        background: isSelected ? '#3b82f6' : 'rgba(255,255,255,0.15)',
                        border: '2px solid rgba(255,255,255,0.8)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        zIndex: 3,
                        boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
                      }}>
                        {isSelected && '✓'}
                      </div>
                    )}

                    {box.type === 'folder' && (
                      <div className="card__tag" style={{ background: 'rgba(37,99,235,0.4)', color: '#fff', borderColor: 'rgba(37,99,235,0.3)', top: '12px', right: '12px' }}>
                        FOLDER
                      </div>
                    )}

                    {box.type === 'folder' && (
                      <div style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '3.5rem',
                        background: 'rgba(0,0,0,0.25)',
                        backdropFilter: 'blur(2px)'
                      }}>
                        📂
                      </div>
                    )}
                    
                    {!selectionMode && (
                      <div style={{
                        position: 'absolute',
                        top: '12px',
                        right: '12px',
                        display: 'flex',
                        gap: '8px',
                        zIndex: 2
                      }}>
                        <button 
                          onClick={(e) => handleEdit(box, e)}
                          style={{
                            background: 'rgba(13, 13, 26, 0.5)',
                            backdropFilter: 'blur(16px)',
                            border: '1px solid rgba(255,255,255,0.15)',
                            color: '#fff',
                            width: '32px',
                            height: '32px',
                            borderRadius: '10px',
                            cursor: 'pointer',
                            fontSize: '0.85rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'all 0.3s'
                          }}
                          onMouseOver={(e) => e.currentTarget.style.background = 'rgba(124,58,237,0.7)'}
                          onMouseOut={(e) => e.currentTarget.style.background = 'rgba(13, 13, 26, 0.5)'}
                        >
                          ✎
                        </button>
                      </div>
                    )}
                  </div>
                
                  <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flex: 1, background: 'linear-gradient(to bottom, rgba(255,255,255,0.02), transparent)' }}>
                    <h2 className="card__title" style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{box.title}</h2>
                    <p className="card__desc" style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', lineHeight: '1.4' }}>{box.desc}</p>
                    
                    <div className="card__footer" style={{ marginTop: 'auto', paddingTop: '0.75rem' }}>
                      <span className="card__meta" style={{ opacity: 0.6, fontSize: '0.7rem' }}>ID: {box.id}</span>
                      {box.type === 'folder' && <span className="card__meta" style={{ color: '#60a5fa', fontWeight: 600, fontSize: '0.7rem' }}>Directory</span>}
                    </div>
                  </div>
                </article>
              );
            })}
            {filteredBoxes.length === 0 && (
              <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '6rem 2rem', opacity: 0.5 }}>
                <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>✨</div>
                <p style={{ fontSize: '1.1rem' }}>No items here yet. Time to create something beautiful!</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Move Modal */}
      {showMoveModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.85)',
          backdropFilter: 'blur(16px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1100,
          padding: '1rem'
        }}>
          <div className="glass-card" style={{
            width: '100%',
            maxWidth: '500px',
            padding: '2.5rem',
            textAlign: 'left',
            animation: 'fadeUp 0.3s ease-out'
          }}>
            <h2 style={{ marginBottom: '0.5rem', fontSize: '1.75rem', fontWeight: 800 }}>Move {selectedIds.length} Items</h2>
            <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '2rem', fontSize: '0.9rem' }}>Choose a new home for your selection.</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div>
                <h3 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', marginBottom: '1rem' }}>Folders</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '160px', overflowY: 'auto', paddingRight: '10px' }}>
                  <button 
                    onClick={() => moveSelected(null, undefined)}
                    className="btn-secondary"
                    style={{ width: '100%', justifyContent: 'flex-start', padding: '0.75rem 1rem' }}
                  >
                    📂 [Root Workspace]
                  </button>
                  {allFolders.map(folder => (
                    <button 
                      key={folder.id}
                      onClick={() => moveSelected(folder.id, undefined)}
                      className="btn-secondary"
                      style={{ width: '100%', justifyContent: 'flex-start', padding: '0.75rem 1rem' }}
                    >
                      📁 {folder.title}
                    </button>
                  ))}
                </div>
              </div>

              {sidebarItems && (
                <div>
                  <h3 style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', marginBottom: '1rem' }}>Categories</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem' }}>
                    <button 
                      onClick={() => moveSelected(undefined, 'All')}
                      className="btn-secondary"
                      style={{ justifyContent: 'center' }}
                    >
                      🏠 All
                    </button>
                    {sidebarItems.map(item => (
                      <button 
                        key={item}
                        onClick={() => moveSelected(undefined, item)}
                        className="btn-secondary"
                        style={{ justifyContent: 'center' }}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ marginTop: '1rem' }}>
                <button 
                  className="btn-ghost" 
                  style={{ width: '100%', padding: '1rem', borderRadius: '12px' }} 
                  onClick={() => setShowMoveModal(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Metadata Modal */}
      {showModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.8)',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '1rem'
        }}>
          <div className="glass-card" style={{
            width: '100%',
            maxWidth: '480px',
            padding: '2.5rem',
            textAlign: 'left',
            animation: 'fadeUp 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)'
          }}>
            <h2 style={{ marginBottom: '2rem', fontSize: '1.75rem', fontWeight: 800 }}>Edit Details</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '0.75rem' }}>Title</label>
                <input 
                  className="navbar__search input"
                  style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '1rem', color: '#fff', outline: 'none' }}
                  value={editingBox.title}
                  onChange={(e) => setEditingBox({...editingBox, title: e.target.value})}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '0.75rem' }}>Description</label>
                <textarea 
                  style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '1rem', color: '#fff', minHeight: '120px', fontFamily: 'inherit', outline: 'none', resize: 'vertical' }}
                  value={editingBox.desc}
                  onChange={(e) => setEditingBox({...editingBox, desc: e.target.value})}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', marginBottom: '0.75rem' }}>Image URL</label>
                <input 
                  className="navbar__search input"
                  style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '1rem', color: '#fff', outline: 'none' }}
                  value={editingBox.img}
                  onChange={(e) => setEditingBox({...editingBox, img: e.target.value})}
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button className="btn-primary" style={{ flex: 1, padding: '1rem', borderRadius: '12px' }} onClick={saveEdit}>Save Changes</button>
                <button className="btn-ghost" style={{ flex: 1, padding: '1rem', borderRadius: '12px' }} onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState('Study');
  const [collections, setCollections] = useState({
    Study: [
      { id: 1, title: 'Study Hub', desc: 'Focus on your education', img: DEFAULT_IMG, parentId: null, type: 'item' }
    ],
    Fashion: [
      { id: 1, title: 'Style Trends', desc: 'Explore new fashion', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=400', parentId: null, type: 'item', category: 'TOP' }
    ],
    Bookmarks: [
      { id: 1, title: 'Web Resources', desc: 'Your saved links', img: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=400', parentId: null, type: 'item' }
    ]
  });

  const [currentFolderIds, setCurrentFolderIds] = useState({
    Study: null,
    Fashion: null,
    Bookmarks: null
  });

  const updateBoxes = (tab, newBoxes) => {
    setCollections({ ...collections, [tab]: newBoxes });
  };

  const updateFolderId = (tab, id) => {
    setCurrentFolderIds({ ...currentFolderIds, [tab]: id });
  };

  const FASHION_CATEGORIES = ['TOP', 'Bottoms', 'Shoes', 'Accessories', 'Others'];

  return (
    <>
      <Navbar activeTab={activeTab} onNavigate={setActiveTab} />
      <Workspace 
        key={activeTab}
        title={`${activeTab} Collection`}
        subtitle={`Manage your ${activeTab.toLowerCase()} items.`}
        boxes={collections[activeTab]}
        setBoxes={(newBoxes) => updateBoxes(activeTab, newBoxes)}
        currentFolderId={currentFolderIds[activeTab]}
        setCurrentFolderId={(id) => updateFolderId(activeTab, id)}
        sidebarItems={activeTab === 'Fashion' ? FASHION_CATEGORIES : null}
      />
    </>
  );
}

export default App;
