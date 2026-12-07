import { useEffect, useState } from 'react';
import { useProductStore } from '@/store';
import { api } from '@/store';
import toast from 'react-hot-toast';
import {
  Plus,
  Edit2,
  Trash2,
  Check,
  X,
  Loader2,
  FolderOpen,
  AlertTriangle,
} from 'lucide-react';
import { cn } from '@/utils';

export default function CategoryManager() {
  const { categories, fetchCategories } = useProductStore();
  const [newName, setNewName] = useState('');
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [actionLoading, setActionLoading] = useState({});
  const [deleteModal, setDeleteModal] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const handleAdd = async () => {
    const name = newName.trim();
    if (!name) {
      toast.error('Enter a category name');
      return;
    }
    setAdding(true);
    try {
      await api.post('/categories', { name });
      toast.success('Category added');
      setNewName('');
      fetchCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add category');
    } finally {
      setAdding(false);
    }
  };

  const handleUpdate = async (id) => {
    const name = editValue.trim();
    if (!name) {
      toast.error('Category name cannot be empty');
      return;
    }
    setActionLoading((s) => ({ ...s, [`edit_${id}`]: true }));
    try {
      await api.put(`/categories/${id}`, { name });
      toast.success('Category updated');
      setEditingId(null);
      fetchCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update');
    } finally {
      setActionLoading((s) => ({ ...s, [`edit_${id}`]: false }));
    }
  };

  const handleDelete = async (id) => {
    setActionLoading((s) => ({ ...s, [`del_${id}`]: true }));
    try {
      await api.delete(`/categories/${id}`);
      toast.success('Category deleted');
      setDeleteModal(null);
      fetchCategories();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete');
    } finally {
      setActionLoading((s) => ({ ...s, [`del_${id}`]: false }));
    }
  };

  const getCategoryId = (c) => (typeof c === 'string' ? c : c._id || c.name);
  const getCategoryName = (c) => (typeof c === 'string' ? c : c.name);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h2 className="font-heading text-lg font-bold text-navy-500">Categories</h2>
        <p className="text-sm text-steel-400 font-body">
          Manage product categories ({categories.length} total)
        </p>
      </div>

      {/* Add Form */}
      <div className="bg-white rounded-xl border border-steel-100 p-5">
        <label className="label-field">Add New Category</label>
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="e.g. CPVC Fittings"
            className="input-field flex-1"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAdd();
              }
            }}
          />
          <button onClick={handleAdd} disabled={adding} className="btn-primary !px-5">
            {adding ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <Plus className="w-5 h-5" />
                Add
              </>
            )}
          </button>
        </div>
      </div>

      {/* Category List */}
      <div className="bg-white rounded-xl border border-steel-100 overflow-hidden">
        {categories.length === 0 ? (
          <div className="text-center py-12">
            <FolderOpen className="w-10 h-10 text-steel-300 mx-auto mb-2" />
            <p className="text-steel-500 font-body text-sm">No categories yet</p>
          </div>
        ) : (
          <ul className="divide-y divide-steel-100">
            {categories.map((c) => {
              const id = getCategoryId(c);
              const name = getCategoryName(c);
              const isEditing = editingId === id;

              return (
                <li
                  key={id}
                  className="flex items-center justify-between px-5 py-3 hover:bg-steel-50/40 transition-colors"
                >
                  {isEditing ? (
                    <div className="flex items-center gap-2 flex-1 mr-2">
                      <input
                        type="text"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        className="input-field !py-2 flex-1"
                        autoFocus
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleUpdate(id);
                          if (e.key === 'Escape') setEditingId(null);
                        }}
                      />
                      <button
                        onClick={() => handleUpdate(id)}
                        disabled={actionLoading[`edit_${id}`]}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                      >
                        {actionLoading[`edit_${id}`] ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Check className="w-4 h-4" />
                        )}
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="p-2 text-steel-400 hover:bg-steel-50 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-aqua-50 flex items-center justify-center">
                          <FolderOpen className="w-4 h-4 text-aqua-500" />
                        </div>
                        <span className="font-body text-sm font-medium text-navy-500">{name}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => {
                            setEditingId(id);
                            setEditValue(name);
                          }}
                          className="p-2 text-aqua-500 hover:bg-aqua-50 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteModal(c)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-navy-500">Delete Category</h3>
                <p className="text-sm text-steel-500">This may affect related products.</p>
              </div>
            </div>
            <p className="text-sm text-steel-500 mb-6">
              Are you sure you want to delete{' '}
              <span className="font-medium text-navy-500">
                "{getCategoryName(deleteModal)}"
              </span>
              ?
            </p>
            <div className="flex items-center justify-end gap-3">
              <button onClick={() => setDeleteModal(null)} className="btn-ghost">
                Cancel
              </button>
              <button
                onClick={() => handleDelete(getCategoryId(deleteModal))}
                disabled={actionLoading[`del_${getCategoryId(deleteModal)}`]}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-red-500 text-white font-heading font-semibold rounded-lg hover:bg-red-600 transition-colors min-h-[44px] disabled:opacity-50"
              >
                {actionLoading[`del_${getCategoryId(deleteModal)}`] ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Trash2 className="w-4 h-4" />
                )}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
