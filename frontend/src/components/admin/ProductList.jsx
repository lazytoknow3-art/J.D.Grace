import { useEffect, useState, useCallback } from 'react';
import { useProductStore } from '@/store';
import { formatPrice, cn, truncate } from '@/utils';
import ProductForm from './ProductForm';
import toast from 'react-hot-toast';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Check,
  X,
  Loader2,
  Package,
  AlertTriangle,
  ImageOff,
} from 'lucide-react';

export default function ProductList() {
  const {
    products,
    categories,
    loading,
    fetchProducts,
    fetchCategories,
    deleteProduct,
    toggleStock,
    updatePrice,
  } = useProductStore();

  const [view, setView] = useState('list'); // 'list' | 'form'
  const [editingProduct, setEditingProduct] = useState(null);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [deleteModal, setDeleteModal] = useState(null);
  const [editingPriceId, setEditingPriceId] = useState(null);
  const [priceValue, setPriceValue] = useState('');
  const [actionLoading, setActionLoading] = useState({});

  useEffect(() => {
    fetchProducts().catch(() => toast.error('Failed to load products'));
    fetchCategories();
  }, [fetchProducts, fetchCategories]);

  const filtered = products.filter((p) => {
    const matchSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.category && p.category.toLowerCase().includes(search.toLowerCase()));
    const matchCat = !catFilter || p.category === catFilter;
    return matchSearch && matchCat;
  });

  const handleToggleStock = useCallback(
    async (id, currentStatus) => {
      const newStatus = currentStatus === 'in_stock' ? 'out_of_stock' : 'in_stock';
      setActionLoading((s) => ({ ...s, [`stock_${id}`]: true }));
      try {
        await toggleStock(id, newStatus);
        toast.success(newStatus === 'in_stock' ? 'Marked In Stock' : 'Marked Sold Out');
      } catch {
        toast.error('Failed to update stock');
      } finally {
        setActionLoading((s) => ({ ...s, [`stock_${id}`]: false }));
      }
    },
    [toggleStock]
  );

  const handleSavePrice = useCallback(
    async (id) => {
      const price = parseFloat(priceValue);
      if (isNaN(price) || price <= 0) {
        toast.error('Enter a valid price');
        return;
      }
      setActionLoading((s) => ({ ...s, [`price_${id}`]: true }));
      try {
        await updatePrice(id, price);
        toast.success('Price updated');
        setEditingPriceId(null);
      } catch {
        toast.error('Failed to update price');
      } finally {
        setActionLoading((s) => ({ ...s, [`price_${id}`]: false }));
      }
    },
    [priceValue, updatePrice]
  );

  const handleDelete = useCallback(
    async (id) => {
      setActionLoading((s) => ({ ...s, [`del_${id}`]: true }));
      try {
        await deleteProduct(id);
        toast.success('Product deleted');
        setDeleteModal(null);
      } catch {
        toast.error('Failed to delete product');
      } finally {
        setActionLoading((s) => ({ ...s, [`del_${id}`]: false }));
      }
    },
    [deleteProduct]
  );

  const openEdit = (product) => {
    setEditingProduct(product);
    setView('form');
  };

  const openAdd = () => {
    setEditingProduct(null);
    setView('form');
  };

  const onFormDone = () => {
    setView('list');
    setEditingProduct(null);
    fetchProducts();
  };

  // ─── FORM VIEW ───
  if (view === 'form') {
    return <ProductForm product={editingProduct} onCancel={onFormDone} onSuccess={onFormDone} />;
  }

  // ─── LIST VIEW ───
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="font-heading text-lg font-bold text-navy-500">
            All Products ({filtered.length})
          </h2>
        </div>
        <button onClick={openAdd} className="btn-primary">
          <Plus className="w-5 h-5" />
          Add Product
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-steel-400" />
          <input
            type="text"
            placeholder="Search products…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="input-field sm:w-56"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c._id || c} value={typeof c === 'string' ? c : c.name}>
              {typeof c === 'string' ? c : c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex justify-center py-12">
          <Loader2 className="w-8 h-8 text-aqua-500 animate-spin" />
        </div>
      )}

      {/* Empty */}
      {!loading && filtered.length === 0 && (
        <div className="text-center py-16">
          <Package className="w-12 h-12 text-steel-300 mx-auto mb-3" />
          <p className="text-steel-500 font-body">No products found</p>
          <button onClick={openAdd} className="btn-primary mt-4">
            <Plus className="w-4 h-4" />
            Add your first product
          </button>
        </div>
      )}

      {/* Desktop Table */}
      {!loading && filtered.length > 0 && (
        <div className="hidden md:block bg-white rounded-xl border border-steel-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-steel-100 bg-steel-50/60">
                  <th className="text-left px-4 py-3 font-heading font-semibold text-navy-500">Image</th>
                  <th className="text-left px-4 py-3 font-heading font-semibold text-navy-500">Name</th>
                  <th className="text-left px-4 py-3 font-heading font-semibold text-navy-500">Category</th>
                  <th className="text-left px-4 py-3 font-heading font-semibold text-navy-500">Price</th>
                  <th className="text-left px-4 py-3 font-heading font-semibold text-navy-500">Stock</th>
                  <th className="text-right px-4 py-3 font-heading font-semibold text-navy-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-steel-100">
                {filtered.map((p) => (
                  <tr key={p._id} className="hover:bg-steel-50/40 transition-colors">
                    {/* Image */}
                    <td className="px-4 py-3">
                      {p.images?.[0] ? (
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-12 h-12 rounded-lg object-cover border border-steel-100"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-lg bg-steel-100 flex items-center justify-center">
                          <ImageOff className="w-5 h-5 text-steel-400" />
                        </div>
                      )}
                    </td>

                    {/* Name */}
                    <td className="px-4 py-3 font-medium text-navy-500">
                      {truncate(p.name, 40)}
                    </td>

                    {/* Category */}
                    <td className="px-4 py-3 text-steel-500">{p.category || '—'}</td>

                    {/* Price - inline edit */}
                    <td className="px-4 py-3">
                      {editingPriceId === p._id ? (
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            value={priceValue}
                            onChange={(e) => setPriceValue(e.target.value)}
                            className="input-field !py-1 !px-2 w-24 text-sm"
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleSavePrice(p._id);
                              if (e.key === 'Escape') setEditingPriceId(null);
                            }}
                            autoFocus
                          />
                          <button
                            onClick={() => handleSavePrice(p._id)}
                            disabled={actionLoading[`price_${p._id}`]}
                            className="p-1 text-green-600 hover:bg-green-50 rounded min-w-[28px] min-h-[28px] flex items-center justify-center"
                          >
                            {actionLoading[`price_${p._id}`] ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Check className="w-4 h-4" />
                            )}
                          </button>
                          <button
                            onClick={() => setEditingPriceId(null)}
                            className="p-1 text-steel-400 hover:bg-steel-50 rounded min-w-[28px] min-h-[28px] flex items-center justify-center"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            setEditingPriceId(p._id);
                            setPriceValue(String(p.price || 0));
                          }}
                          className="text-navy-500 hover:text-aqua-500 transition-colors cursor-pointer font-medium"
                          title="Click to edit price"
                        >
                          {formatPrice(p.price)}
                        </button>
                      )}
                    </td>

                    {/* Stock */}
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleToggleStock(p._id, p.stockStatus)}
                        disabled={actionLoading[`stock_${p._id}`]}
                        className={cn(
                          'badge-stock cursor-pointer transition-colors min-h-[32px]',
                          p.stockStatus === 'in_stock'
                            ? 'bg-green-100 text-green-700 hover:bg-green-200'
                            : 'bg-red-100 text-red-700 hover:bg-red-200'
                        )}
                      >
                        {actionLoading[`stock_${p._id}`] ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : p.stockStatus === 'in_stock' ? (
                          'In Stock'
                        ) : (
                          'Sold Out'
                        )}
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => openEdit(p)}
                          className="p-2 text-aqua-500 hover:bg-aqua-50 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteModal(p)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Mobile Cards */}
      {!loading && filtered.length > 0 && (
        <div className="md:hidden space-y-3">
          {filtered.map((p) => (
            <div key={p._id} className="bg-white rounded-xl border border-steel-100 p-4">
              <div className="flex gap-3">
                {p.images?.[0] ? (
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-16 h-16 rounded-lg object-cover border border-steel-100 flex-shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-lg bg-steel-100 flex items-center justify-center flex-shrink-0">
                    <ImageOff className="w-6 h-6 text-steel-400" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading font-semibold text-navy-500 text-sm truncate">
                    {p.name}
                  </h3>
                  <p className="text-xs text-steel-400 mt-0.5">{p.category || 'No category'}</p>

                  <div className="flex items-center gap-2 mt-2">
                    {/* Price */}
                    {editingPriceId === p._id ? (
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          value={priceValue}
                          onChange={(e) => setPriceValue(e.target.value)}
                          className="input-field !py-1 !px-2 w-20 text-xs"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSavePrice(p._id);
                            if (e.key === 'Escape') setEditingPriceId(null);
                          }}
                          autoFocus
                        />
                        <button
                          onClick={() => handleSavePrice(p._id)}
                          disabled={actionLoading[`price_${p._id}`]}
                          className="p-1 text-green-600"
                        >
                          {actionLoading[`price_${p._id}`] ? (
                            <Loader2 className="w-3 h-3 animate-spin" />
                          ) : (
                            <Check className="w-3 h-3" />
                          )}
                        </button>
                        <button onClick={() => setEditingPriceId(null)} className="p-1 text-steel-400">
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          setEditingPriceId(p._id);
                          setPriceValue(String(p.price || 0));
                        }}
                        className="text-sm font-medium text-navy-500 hover:text-aqua-500"
                      >
                        {formatPrice(p.price)}
                      </button>
                    )}

                    {/* Stock toggle */}
                    <button
                      onClick={() => handleToggleStock(p._id, p.stockStatus)}
                      disabled={actionLoading[`stock_${p._id}`]}
                      className={cn(
                        'badge-stock cursor-pointer text-[10px]',
                        p.stockStatus === 'in_stock'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      )}
                    >
                      {actionLoading[`stock_${p._id}`] ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : p.stockStatus === 'in_stock' ? (
                        'In Stock'
                      ) : (
                        'Sold Out'
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Card Actions */}
              <div className="flex items-center justify-end gap-2 mt-3 pt-3 border-t border-steel-100">
                <button onClick={() => openEdit(p)} className="btn-ghost text-xs !px-3 !py-1.5">
                  <Edit2 className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button
                  onClick={() => setDeleteModal(p)}
                  className="btn-ghost text-xs !px-3 !py-1.5 !text-red-500 hover:!bg-red-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-navy-500">Delete Product</h3>
                <p className="text-sm text-steel-500">This action cannot be undone.</p>
              </div>
            </div>
            <p className="text-sm text-steel-500 mb-6">
              Are you sure you want to delete{' '}
              <span className="font-medium text-navy-500">"{deleteModal.name}"</span>?
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setDeleteModal(null)}
                className="btn-ghost"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteModal._id)}
                disabled={actionLoading[`del_${deleteModal._id}`]}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-red-500 text-white font-heading font-semibold rounded-lg hover:bg-red-600 transition-colors min-h-[44px] disabled:opacity-50"
              >
                {actionLoading[`del_${deleteModal._id}`] ? (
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
