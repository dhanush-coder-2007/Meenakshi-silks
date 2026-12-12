import React, { useState } from 'react';
import { PRODUCTS, CATEGORIES } from '../data/mockData';
import { Plus, Edit2, Trash2, Search, X, Check, ShoppingBag, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Products() {
  const [productList, setProductList] = useState(PRODUCTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Modal / Form States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: 'sarees',
    subCategory: '',
    price: '',
    discountPrice: '',
    stock: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=400&q=80'
  });

  const [formErrors, setFormErrors] = useState({});

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      category: 'sarees',
      subCategory: '',
      price: '',
      discountPrice: '',
      stock: '',
      description: '',
      image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=400&q=80'
    });
    setFormErrors({});
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      subCategory: product.subCategory,
      price: product.price,
      discountPrice: product.discountPrice || '',
      stock: product.stock,
      description: product.description,
      image: product.images[0]
    });
    setFormErrors({});
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this handloom product?")) {
      setProductList(prev => prev.filter(p => p.id !== id));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Product name is required';
    if (!formData.subCategory.trim()) errors.subCategory = 'Fabric or technique type is required';
    if (!formData.price || Number(formData.price) <= 0) errors.price = 'Valid price is required';
    if (!formData.stock || Number(formData.stock) < 0) errors.stock = 'Valid stock level is required';
    if (!formData.description.trim()) errors.description = 'Description is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const formattedProduct = {
      id: editingProduct ? editingProduct.id : `product-custom-${Date.now()}`,
      name: formData.name,
      category: formData.category,
      subCategory: formData.subCategory,
      price: Number(formData.price),
      discountPrice: formData.discountPrice ? Number(formData.discountPrice) : null,
      rating: editingProduct ? editingProduct.rating : 5.0,
      reviewCount: editingProduct ? editingProduct.reviewCount : 0,
      isFeatured: editingProduct ? editingProduct.isFeatured : false,
      isNew: editingProduct ? editingProduct.isNew : true,
      description: formData.description,
      images: [formData.image],
      specifications: editingProduct ? editingProduct.specifications : {
        "Fabric": formData.subCategory,
        "Weaving Technique": "Handloom Craft",
        "Care": "Dry Clean Recommended",
        "Origin": "Direct from Weavers"
      },
      stock: Number(formData.stock),
      reviews: editingProduct ? editingProduct.reviews : []
    };

    if (editingProduct) {
      setProductList(prev => prev.map(p => p.id === editingProduct.id ? formattedProduct : p));
    } else {
      setProductList(prev => [formattedProduct, ...prev]);
    }
    
    setIsModalOpen(false);
  };

  // Stock indicator styles
  const getStockBadge = (stock) => {
    if (stock === 0) return 'text-red-600 bg-red-50 border-red-200';
    if (stock <= 2) return 'text-rose-500 bg-rose-50 border-rose-100';
    if (stock <= 5) return 'text-amber-600 bg-amber-50 border-amber-100';
    return 'text-emerald-600 bg-emerald-50 border-emerald-100';
  };

  const filteredProducts = productList.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.subCategory.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 font-sans">
      {/* Search, Filter & Actions Top bar */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-grow max-w-xl">
          {/* Search bar */}
          <div className="relative flex-grow">
            <input
              type="text"
              placeholder="Search by name, fabric..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-burgundy text-xs bg-slate-50 w-full"
            />
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
          </div>

          {/* Category Dropdown */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-brand-burgundy text-xs bg-slate-50"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="flex items-center justify-center space-x-1.5 px-4.5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Main product management list */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 p-6">
            <ShoppingBag className="h-8 w-8 text-slate-300 mx-auto mb-2" />
            <p className="text-slate-500 text-sm">No items found matching the filter options.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-slate-50 text-slate-400 border-b border-slate-100 uppercase tracking-wider text-[10px] font-bold">
                  <th className="px-6 py-4">Image</th>
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Fabric</th>
                  <th className="px-6 py-4">Original Price</th>
                  <th className="px-6 py-4">Active Stock</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-sans">
                {filteredProducts.map((p) => {
                  const activePrice = p.discountPrice || p.price;
                  return (
                    <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <img src={p.images[0]} alt={p.name} className="h-12 w-10 object-cover rounded border" />
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-900 truncate max-w-[150px] sm:max-w-xs" title={p.name}>
                        {p.name}
                      </td>
                      <td className="px-6 py-4 uppercase tracking-wider text-[10px] font-bold text-slate-400">{p.category}</td>
                      <td className="px-6 py-4 font-medium text-slate-600">{p.subCategory}</td>
                      <td className="px-6 py-4 font-bold text-brand-burgundy">
                        ₹{activePrice.toLocaleString('en-IN')}
                        {p.discountPrice && (
                          <span className="text-[10px] text-slate-400 line-through block font-light">₹{p.price.toLocaleString('en-IN')}</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold border ${getStockBadge(p.stock)}`}>
                          {p.stock === 0 ? 'Out of Stock' : `${p.stock} units`}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center space-x-2">
                          <button
                            onClick={() => handleOpenEditModal(p)}
                            className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
                            title="Edit"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(p.id)}
                            className="p-2 text-slate-400 hover:text-red-500 hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit product modal overlay */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Modal backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/60"
              onClick={() => setIsModalOpen(false)}
            />

            {/* Modal card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-xl border border-slate-200 shadow-2xl z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <h3 className="font-serif font-bold text-slate-800 uppercase tracking-wide text-sm sm:text-base">
                  {editingProduct ? `Edit: ${editingProduct.name}` : 'Add New Handloom Product'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 cursor-pointer">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Product Title *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className={`w-full px-3 py-2 border rounded focus:outline-none focus:border-brand-burgundy text-xs bg-slate-50 ${
                        formErrors.name ? 'border-red-400' : 'border-slate-200'
                      }`}
                    />
                    {formErrors.name && <p className="text-[10px] text-red-500 font-medium mt-1">{formErrors.name}</p>}
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Category *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:border-brand-burgundy text-xs bg-slate-50"
                    >
                      {CATEGORIES.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Fabric or technique type *</label>
                    <input
                      type="text"
                      placeholder="e.g. Kanjeevaram Silk"
                      value={formData.subCategory}
                      onChange={(e) => setFormData(prev => ({ ...prev, subCategory: e.target.value }))}
                      className={`w-full px-3 py-2 border rounded focus:outline-none focus:border-brand-burgundy text-xs bg-slate-50 ${
                        formErrors.subCategory ? 'border-red-400' : 'border-slate-200'
                      }`}
                    />
                    {formErrors.subCategory && <p className="text-[10px] text-red-500 font-medium mt-1">{formErrors.subCategory}</p>}
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Original Price (INR) *</label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                      className={`w-full px-3 py-2 border rounded focus:outline-none focus:border-brand-burgundy text-xs bg-slate-50 ${
                        formErrors.price ? 'border-red-400' : 'border-slate-200'
                      }`}
                    />
                    {formErrors.price && <p className="text-[10px] text-red-500 font-medium mt-1">{formErrors.price}</p>}
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Discount Price (Optional)</label>
                    <input
                      type="number"
                      value={formData.discountPrice}
                      onChange={(e) => setFormData(prev => ({ ...prev, discountPrice: e.target.value }))}
                      className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:border-brand-burgundy text-xs bg-slate-50"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Active Stock count *</label>
                    <input
                      type="number"
                      value={formData.stock}
                      onChange={(e) => setFormData(prev => ({ ...prev, stock: e.target.value }))}
                      className={`w-full px-3 py-2 border rounded focus:outline-none focus:border-brand-burgundy text-xs bg-slate-50 ${
                        formErrors.stock ? 'border-red-400' : 'border-slate-200'
                      }`}
                    />
                    {formErrors.stock && <p className="text-[10px] text-red-500 font-medium mt-1">{formErrors.stock}</p>}
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">High-Res Image URL</label>
                    <input
                      type="text"
                      value={formData.image}
                      onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                      className="w-full px-3 py-2 border border-slate-200 rounded focus:outline-none focus:border-brand-burgundy text-xs bg-slate-50"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">Description *</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                      rows="4"
                      className={`w-full px-3 py-2 border rounded focus:outline-none focus:border-brand-burgundy text-xs bg-slate-50 ${
                        formErrors.description ? 'border-red-400' : 'border-slate-200'
                      }`}
                    />
                    {formErrors.description && <p className="text-[10px] text-red-500 font-medium mt-1">{formErrors.description}</p>}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-2 border border-slate-200 text-slate-500 hover:bg-slate-50 rounded text-xs font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
