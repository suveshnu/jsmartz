import React, { useState, useEffect } from 'react';
import {
  Shield,
  Package,
  ShoppingBag,
  Users,
  TrendingUp,
  AlertTriangle,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  Clock,
  Truck,
  DollarSign,
  Tag,
  Search,
  X,
  Layers,
  BarChart3,
  ChevronRight,
  Upload,
  Image as ImageIcon,
  RotateCcw,
  Sparkles,
  Eye,
  Copy,
  Archive,
  Menu,
  LogOut,
  SlidersHorizontal,
  ArrowUpRight,
  Check,
  AlertCircle,
  ExternalLink,
  Settings,
  Store,
  UserCheck,
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { formatPrice, formatDate } from '../utils/formatters';
import { Product, OrderStatus, SizeOption, ProductSizeStock, ProductColor, Category, Order } from '../types';
import { Logo } from '../components/common/Logo';

interface AdminDashboardPageProps {
  onNavigate: (page: string, params?: any) => void;
  initialTab?: 'dashboard' | 'products' | 'add-product' | 'orders' | 'inventory' | 'categories' | 'customers' | 'offers' | 'settings';
}

const ALL_SIZES: SizeOption[] = ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'];

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ onNavigate, initialTab = 'dashboard' }) => {
  const {
    products,
    categories,
    orders,
    offers,
    updateOrderStatus,
    addProduct,
    updateProduct,
    deleteProduct,
    clearAllProducts,
    loadSampleProducts,
    addCategory,
    deleteCategory,
    addOffer,
    toggleOfferActive,
    deleteOffer,
  } = useShop();

  const { user, isAdmin, adminLogout } = useAuth();
  const { showToast } = useToast();

  // Access Control: Redirect non-admins to admin login
  useEffect(() => {
    if (!isAdmin) {
      onNavigate('admin/login');
    }
  }, [isAdmin, onNavigate]);

  const [activeTab, setActiveTab] = useState<
    'dashboard' | 'products' | 'add-product' | 'orders' | 'inventory' | 'categories' | 'customers' | 'offers' | 'settings'
  >(initialTab);

  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Filters & Search
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('all');
  const [productStatusFilter, setProductStatusFilter] = useState('all');
  const [orderFilterStatus, setOrderFilterStatus] = useState<string>('all');
  const [inventorySearch, setInventorySearch] = useState('');
  const [customerSearch, setCustomerSearch] = useState('');

  // Delete Confirmation Modal State
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  // Form State for Add / Edit Product
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [pName, setPName] = useState('');
  const [pCategory, setPCategory] = useState('shirts');
  const [pSku, setPSku] = useState('');
  const [pPrice, setPPrice] = useState('2499');
  const [pDiscountPrice, setPDiscountPrice] = useState('1999');
  const [pFabric, setPFabric] = useState('100% Long-Staple Egyptian Giza Cotton');
  const [pFit, setPFit] = useState('Contemporary Slim Fit');
  const [pPattern, setPPattern] = useState('Solid Royal Weave');
  const [pDescription, setPDescription] = useState('Impeccably tailored luxury menswear piece handcrafted from premium natural fibers.');
  const [pCare, setPCare] = useState('Dry clean recommended or gentle cold machine wash. Warm iron.');
  const [pImages, setPImages] = useState<string[]>([]);
  const [pCustomImageUrl, setPCustomImageUrl] = useState('');
  const [pFeatured, setPFeatured] = useState(true);
  const [pStatus, setPStatus] = useState<'published' | 'draft' | 'archived' | 'out_of_stock'>('published');
  const [pCollection, setPCollection] = useState('Signature Collection');

  // Enabled Sizes with stock
  const [pEnabledSizes, setPEnabledSizes] = useState<Record<SizeOption, boolean>>({
    S: true,
    M: true,
    L: true,
    XL: true,
    XXL: true,
    XXXL: false,
  });

  const [pSizeStocks, setPSizeStocks] = useState<Record<SizeOption, number>>({
    S: 10,
    M: 15,
    L: 20,
    XL: 12,
    XXL: 6,
    XXXL: 0,
  });

  // Colors
  const [pColors, setPColors] = useState<ProductColor[]>([
    { name: 'Midnight Navy', hex: '#0B152E' },
    { name: 'Pure White', hex: '#FFFFFF' },
  ]);
  const [newColorName, setNewColorName] = useState('');
  const [newColorHex, setNewColorHex] = useState('#D4AF37');

  // Category modal
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [catName, setCatName] = useState('');
  const [catImage, setCatImage] = useState('');
  const [catDesc, setCatDesc] = useState('');

  // Offer modal
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [offCode, setOffCode] = useState('');
  const [offTitle, setOffTitle] = useState('');
  const [offDiscount, setOffDiscount] = useState('20');
  const [offMinSpend, setOffMinSpend] = useState('2000');

  // Computed discount percentage
  const numPrice = Number(pPrice) || 0;
  const numDiscountPrice = Number(pDiscountPrice) || numPrice;
  const discountPercent = numPrice > numDiscountPrice ? Math.round(((numPrice - numDiscountPrice) / numPrice) * 100) : 0;

  // KPI Calculations
  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);
  const publishedProducts = products.filter((p) => p.status !== 'draft' && p.status !== 'archived');
  const draftProducts = products.filter((p) => p.status === 'draft');
  const lowStockProducts = products.filter((p) => {
    const total = p.sizes.reduce((sum, s) => sum + s.stock, 0);
    return total > 0 && total <= 5;
  });
  const outOfStockProducts = products.filter((p) => {
    const total = p.sizes.reduce((sum, s) => sum + s.stock, 0);
    return total === 0 || !p.inStock;
  });

  // Build customer list from orders and registered accounts
  const customersList = Array.from(
    orders.reduce((map, ord) => {
      const email = ord.customer.email.toLowerCase();
      if (!map.has(email)) {
        map.set(email, {
          name: ord.customer.name,
          email: ord.customer.email,
          phone: ord.customer.phone,
          city: ord.shippingAddress.city,
          totalOrders: 0,
          totalSpent: 0,
          firstOrderDate: ord.createdAt,
          lastOrderDate: ord.createdAt,
        });
      }
      const existing = map.get(email)!;
      existing.totalOrders += 1;
      existing.totalSpent += ord.total;
      existing.lastOrderDate = ord.createdAt;
      return map;
    }, new Map<string, any>()).values()
  );

  // Auto-generate SKU
  const generateNewSku = (categorySlug: string) => {
    const prefix = categorySlug.slice(0, 3).toUpperCase();
    const random = Math.floor(100 + Math.random() * 900);
    return `JSM-${prefix}-${random}`;
  };

  const handleOpenAddNewProduct = () => {
    setIsEditing(false);
    setEditingId(null);
    setPName('');
    setPCategory('shirts');
    setPSku(generateNewSku('shirts'));
    setPPrice('2499');
    setPDiscountPrice('1999');
    setPFabric('100% Egyptian Giza Cotton');
    setPFit('Contemporary Slim Fit');
    setPPattern('Solid Royal Weave');
    setPDescription('Impeccably tailored luxury menswear piece handcrafted from the finest natural fibers for exceptional comfort and sartorial elegance.');
    setPCare('Dry Clean or Gentle Cold Wash. Warm iron.');
    setPImages([]);
    setPFeatured(true);
    setPStatus('published');
    setPCollection('Signature Collection');
    setPEnabledSizes({ S: true, M: true, L: true, XL: true, XXL: true, XXXL: false });
    setPSizeStocks({ S: 10, M: 15, L: 20, XL: 12, XXL: 6, XXXL: 0 });
    setPColors([
      { name: 'Midnight Navy', hex: '#0B152E' },
      { name: 'Pure White', hex: '#FFFFFF' },
    ]);
    setActiveTab('add-product');
  };

  const handleOpenEditProduct = (prod: Product) => {
    setIsEditing(true);
    setEditingId(prod.id);
    setPName(prod.name);
    setPCategory(prod.category);
    setPSku(prod.sku || generateNewSku(prod.category));
    setPPrice(prod.price.toString());
    setPDiscountPrice(prod.discountPrice ? prod.discountPrice.toString() : prod.price.toString());
    setPFabric(prod.fabric || '');
    setPFit(prod.fit || '');
    setPPattern(prod.pattern || 'Fine Weave');
    setPDescription(prod.description || '');
    setPCare(prod.care?.join('. ') || 'Dry Clean Only');
    setPImages(prod.images || []);
    setPFeatured(!!prod.featured);
    setPStatus(prod.status || 'published');
    setPCollection(prod.collection || 'Signature Collection');

    const newEnabled: Record<SizeOption, boolean> = { S: false, M: false, L: false, XL: false, XXL: false, XXXL: false };
    const newStocks: Record<SizeOption, number> = { S: 0, M: 0, L: 0, XL: 0, XXL: 0, XXXL: 0 };

    prod.sizes.forEach((s) => {
      newEnabled[s.size] = true;
      newStocks[s.size] = s.stock;
    });

    setPEnabledSizes(newEnabled);
    setPSizeStocks(newStocks);
    setPColors(prod.colors || [{ name: 'Black', hex: '#000000' }]);

    setActiveTab('add-product');
  };

  const handleDuplicateProduct = (prod: Product) => {
    const duplicatedSku = `${prod.sku}-COPY`;

    addProduct({
      name: `${prod.name} (Copy)`,
      category: prod.category,
      categoryName: prod.categoryName,
      price: prod.price,
      discountPrice: prod.discountPrice,
      discountPercentage: prod.discountPercentage,
      rating: 5.0,
      reviewCount: 0,
      images: [...prod.images],
      primaryImage: prod.images[0],
      description: prod.description,
      fabric: prod.fabric,
      fit: prod.fit,
      pattern: prod.pattern,
      colors: [...prod.colors],
      sizes: [...prod.sizes],
      inStock: prod.inStock,
      featured: false,
      isNewArrival: true,
      isBestSeller: false,
      collection: prod.collection,
      sku: duplicatedSku,
      care: [...prod.care],
      tags: [...prod.tags],
      status: 'draft',
    });

    showToast('Product Duplicated', `Created draft copy: ${prod.name} (Copy)`, 'gold');
  };

  // Image Upload File Handler
  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const resultStr = event.target.result as string;
          setPImages((prev) => [...prev, resultStr]);
          showToast('Image Uploaded', `${file.name} added to gallery`, 'gold');
        }
      };
      reader.readAsDataURL(file);
    });

    e.target.value = '';
  };

  const handleAddImageUrl = () => {
    if (!pCustomImageUrl.trim()) return;
    setPImages((prev) => [...prev, pCustomImageUrl.trim()]);
    setPCustomImageUrl('');
    showToast('Image Added', 'URL added to product gallery', 'info');
  };

  const handleRemoveImage = (index: number) => {
    setPImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSetPrimaryImage = (index: number) => {
    if (index === 0) return;
    setPImages((prev) => {
      const selected = prev[index];
      const rest = prev.filter((_, i) => i !== index);
      return [selected, ...rest];
    });
    showToast('Primary Cover Set', 'This image will be displayed on the storefront card.', 'info');
  };

  const handleAddColor = () => {
    if (!newColorName.trim()) return;
    setPColors((prev) => [...prev, { name: newColorName.trim(), hex: newColorHex }]);
    setNewColorName('');
    showToast('Color Added', newColorName, 'info');
  };

  const handleRemoveColor = (index: number) => {
    setPColors((prev) => prev.filter((_, i) => i !== index));
  };

  // Save / Publish Product
  const handleSaveProduct = (saveStatus: 'published' | 'draft') => {
    if (!pName.trim()) {
      showToast('Validation Error', 'Product Name is required.', 'info');
      return;
    }

    if (saveStatus === 'published' && pImages.length === 0) {
      showToast('Validation Error', 'Please upload at least 1 actual product image before publishing.', 'info');
      return;
    }

    const enabledSizesList: ProductSizeStock[] = ALL_SIZES.filter((s) => pEnabledSizes[s]).map((s) => ({
      size: s,
      stock: Number(pSizeStocks[s]) || 0,
    }));

    if (saveStatus === 'published' && enabledSizesList.length === 0) {
      showToast('Validation Error', 'Please select at least one available size.', 'info');
      return;
    }

    const totalStock = enabledSizesList.reduce((sum, s) => sum + s.stock, 0);
    const catObj = categories.find((c) => c.slug === pCategory) || categories[0];
    const finalPrice = Number(pPrice) || 1999;
    const finalDiscountPrice = pDiscountPrice ? Number(pDiscountPrice) : finalPrice;
    const finalDiscountPercentage = finalPrice > finalDiscountPrice ? Math.round(((finalPrice - finalDiscountPrice) / finalPrice) * 100) : 0;

    const productPayload = {
      name: pName.trim(),
      category: pCategory,
      categoryName: catObj ? catObj.name : 'Menswear',
      price: finalPrice,
      discountPrice: finalDiscountPrice,
      discountPercentage: finalDiscountPercentage,
      fabric: pFabric.trim() || 'Premium Natural Fiber',
      fit: pFit.trim() || 'Contemporary Slim Fit',
      pattern: pPattern.trim() || 'Solid Royal Weave',
      description: pDescription.trim(),
      images: pImages.length > 0 ? pImages : ['https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop'],
      primaryImage: pImages[0] || 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop',
      colors: pColors.length > 0 ? pColors : [{ name: 'Midnight Navy', hex: '#0B152E' }],
      sizes: enabledSizesList.length > 0 ? enabledSizesList : [{ size: 'M' as SizeOption, stock: 10 }],
      inStock: totalStock > 0,
      featured: pFeatured,
      collection: pCollection,
      sku: pSku.trim() || generateNewSku(pCategory),
      care: pCare.split('.').map((c) => c.trim()).filter(Boolean),
      tags: [pCategory, 'luxury', 'tailored', 'jsmartz'],
      status: saveStatus,
      updatedAt: new Date().toISOString(),
    };

    if (isEditing && editingId) {
      updateProduct(editingId, productPayload);
      showToast(
        saveStatus === 'published' ? 'PRODUCT PUBLISHED SUCCESSFULLY' : 'Draft Saved',
        `${pName} has been updated in the catalog.`,
        'gold'
      );
    } else {
      addProduct({
        ...productPayload,
        rating: 5.0,
        reviewCount: 1,
        isNewArrival: true,
        isBestSeller: false,
        createdAt: new Date().toISOString(),
      });
      showToast(
        saveStatus === 'published' ? 'PRODUCT PUBLISHED SUCCESSFULLY' : 'Draft Saved',
        `${pName} is now active and accessible on customer storefront.`,
        'gold'
      );
    }

    setActiveTab('products');
  };

  const handleConfirmDelete = () => {
    if (!productToDelete) return;
    deleteProduct(productToDelete.id);
    showToast('Product Deleted', `${productToDelete.name} has been removed.`, 'info');
    setProductToDelete(null);
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;

    addCategory({
      name: catName.trim(),
      image: catImage || 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=1200&auto=format&fit=crop',
      description: catDesc || 'Handcrafted luxury menswear collection.',
      itemCount: 0,
      featured: true,
    });

    setShowCategoryModal(false);
    setCatName('');
    setCatImage('');
    setCatDesc('');
  };

  const handleSaveOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!offCode.trim() || !offTitle.trim()) return;

    addOffer({
      code: offCode.toUpperCase().trim(),
      title: offTitle.trim(),
      description: `Enjoy ${offDiscount}% privileged discount on orders above ₹${offMinSpend}.`,
      discountType: 'percentage',
      discountValue: Number(offDiscount),
      minSpend: Number(offMinSpend),
      validUntil: '2026-12-31',
      isActive: true,
      badge: 'PROMO CODE',
    });

    setShowOfferModal(false);
    setOffCode('');
    setOffTitle('');
  };

  // Filtered Products for Catalog
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.categoryName.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.sku.toLowerCase().includes(productSearch.toLowerCase());

    const matchesCategory = productCategoryFilter === 'all' || p.category === productCategoryFilter;
    const matchesStatus = productStatusFilter === 'all' || (p.status || 'published') === productStatusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const filteredOrders = orders.filter((o) =>
    orderFilterStatus === 'all' ? true : o.orderStatus === orderFilterStatus
  );

  const filteredInventory = products.filter((p) =>
    p.name.toLowerCase().includes(inventorySearch.toLowerCase()) ||
    p.sku.toLowerCase().includes(inventorySearch.toLowerCase()) ||
    p.categoryName.toLowerCase().includes(inventorySearch.toLowerCase())
  );

  const filteredCustomers = customersList.filter((c) =>
    c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
    c.email.toLowerCase().includes(customerSearch.toLowerCase()) ||
    c.phone.toLowerCase().includes(customerSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-midnight-950 text-ivory-100 flex flex-col lg:flex-row">
      {/* 1. ADMIN SIDEBAR (DESKTOP + RESPONSIVE MOBILE DRAWER) */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-navy-950/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 bottom-0 z-50 w-72 bg-navy-900 border-r border-gold-500/20 flex flex-col justify-between p-5 transition-transform duration-300 ${
          isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <Logo size="sm" variant="light" />
              <div>
                <span className="text-[10px] font-bold tracking-widest text-gold-400 uppercase block">
                  ADMIN PORTAL
                </span>
                <span className="text-xs font-serif font-bold text-ivory-100">
                  Control Center
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsMobileSidebarOpen(false)}
              className="lg:hidden p-1.5 text-ivory-400 hover:text-gold-400"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Menu */}
          <nav className="space-y-1 text-xs font-bold uppercase tracking-wider">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
              { id: 'products', label: `Products (${products.length})`, icon: Package },
              { id: 'add-product', label: '+ Add New Product', icon: Plus, highlight: true },
              { id: 'orders', label: `Orders (${orders.length})`, icon: ShoppingBag },
              { id: 'inventory', label: 'Inventory & Stock', icon: AlertTriangle },
              { id: 'categories', label: `Categories (${categories.length})`, icon: Layers },
              { id: 'customers', label: `Customers (${customersList.length})`, icon: Users },
              { id: 'offers', label: `Coupons (${offers.length})`, icon: Tag },
              { id: 'settings', label: 'Store Operations', icon: Settings },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.id === 'add-product') {
                      handleOpenAddNewProduct();
                    } else {
                      setActiveTab(item.id as any);
                    }
                    setIsMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-gold-500 text-navy-950 font-extrabold shadow-gold-sm'
                      : item.highlight
                      ? 'bg-gold-500/10 text-gold-400 hover:bg-gold-500/20 border border-gold-500/30'
                      : 'text-ivory-300 hover:bg-white/5 hover:text-gold-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {isActive && <ChevronRight className="w-3.5 h-3.5" />}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions: Storefront Link & Logout */}
        <div className="pt-4 border-t border-white/10 space-y-2 text-xs">
          <button
            onClick={() => onNavigate('home')}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-ivory-300 hover:bg-white/5 hover:text-gold-400 transition-colors uppercase font-bold tracking-wider"
          >
            <div className="flex items-center gap-2.5">
              <Store className="w-4 h-4 text-gold-400" />
              <span>View Storefront</span>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-ivory-500" />
          </button>

          <button
            onClick={() => {
              adminLogout();
              showToast('Logged Out', 'You have securely logged out of the Admin Portal.', 'info');
              onNavigate('admin/login');
            }}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-rose-400 hover:bg-rose-950/40 transition-colors uppercase font-bold tracking-wider"
          >
            <LogOut className="w-4 h-4" />
            <span>Secure Logout</span>
          </button>
        </div>
      </aside>

      {/* 2. MAIN CONTENT VIEW */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-10 space-y-8">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-navy-900 border border-gold-500/30 text-gold-400"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-serif text-ivory-50 font-bold">
                  {activeTab === 'dashboard' && 'Executive Overview'}
                  {activeTab === 'products' && 'Product Catalog'}
                  {activeTab === 'add-product' && (isEditing ? 'Edit Garment' : 'Create & Publish New Garment')}
                  {activeTab === 'orders' && 'Customer Orders'}
                  {activeTab === 'inventory' && 'Inventory Management'}
                  {activeTab === 'categories' && 'Categories Taxonomy'}
                  {activeTab === 'customers' && 'Registered Patrons & Customers'}
                  {activeTab === 'offers' && 'Promotions & Coupons'}
                  {activeTab === 'settings' && 'Flagship Operations'}
                </h1>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  Live
                </span>
              </div>
              <p className="text-xs text-ivory-400 mt-0.5">
                J SMARTZ Menswear • Real-time storefront synchronization
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleOpenAddNewProduct}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2.5 bg-gold-gradient text-navy-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-gold-sm hover:opacity-95 transition-opacity"
            >
              <Plus className="w-4 h-4" /> Add Product
            </button>

            <button
              onClick={() => onNavigate('home')}
              className="px-4 py-2.5 bg-navy-900 hover:bg-navy-800 text-gold-400 border border-gold-500/30 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-1.5"
            >
              <Store className="w-4 h-4" /> Store
            </button>
          </div>
        </div>

        {/* TAB 1: EXECUTIVE DASHBOARD OVERVIEW */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
              <div className="p-5 rounded-2xl bg-navy-900/70 border border-gold-500/20">
                <div className="flex items-center justify-between text-xs text-ivory-400 mb-2">
                  <span className="uppercase tracking-wider">Gross Sales</span>
                  <DollarSign className="w-4 h-4 text-gold-400" />
                </div>
                <p className="text-xl sm:text-2xl font-extrabold text-gold-text font-mono">
                  {formatPrice(totalRevenue)}
                </p>
                <p className="text-[10px] text-emerald-400 mt-1 font-semibold flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> +24% vs Last Month
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-navy-900/70 border border-gold-500/20">
                <div className="flex items-center justify-between text-xs text-ivory-400 mb-2">
                  <span className="uppercase tracking-wider">Total Orders</span>
                  <ShoppingBag className="w-4 h-4 text-gold-400" />
                </div>
                <p className="text-xl sm:text-2xl font-extrabold text-ivory-100 font-mono">
                  {orders.length}
                </p>
                <p className="text-[10px] text-ivory-400 mt-1">Live customer orders</p>
              </div>

              <div className="p-5 rounded-2xl bg-navy-900/70 border border-gold-500/20">
                <div className="flex items-center justify-between text-xs text-ivory-400 mb-2">
                  <span className="uppercase tracking-wider">Total Garments</span>
                  <Package className="w-4 h-4 text-gold-400" />
                </div>
                <p className="text-xl sm:text-2xl font-extrabold text-ivory-100 font-mono">
                  {products.length}
                </p>
                <p className="text-[10px] text-gold-400 mt-1">{publishedProducts.length} published • {draftProducts.length} draft</p>
              </div>

              <div className="p-5 rounded-2xl bg-navy-900/70 border border-gold-500/20">
                <div className="flex items-center justify-between text-xs text-ivory-400 mb-2">
                  <span className="uppercase tracking-wider">Customers</span>
                  <Users className="w-4 h-4 text-gold-400" />
                </div>
                <p className="text-xl sm:text-2xl font-extrabold text-ivory-100 font-mono">
                  {customersList.length}
                </p>
                <p className="text-[10px] text-ivory-400 mt-1">Active registered patrons</p>
              </div>

              <div className="p-5 rounded-2xl bg-navy-900/70 border border-amber-500/20">
                <div className="flex items-center justify-between text-xs text-ivory-400 mb-2">
                  <span className="uppercase tracking-wider">Low Stock</span>
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                </div>
                <p className="text-xl sm:text-2xl font-extrabold text-amber-400 font-mono">
                  {lowStockProducts.length}
                </p>
                <p className="text-[10px] text-amber-300/80 mt-1">≤ 5 units remaining</p>
              </div>

              <div className="p-5 rounded-2xl bg-navy-900/70 border border-rose-500/20">
                <div className="flex items-center justify-between text-xs text-ivory-400 mb-2">
                  <span className="uppercase tracking-wider">Out of Stock</span>
                  <AlertCircle className="w-4 h-4 text-rose-400" />
                </div>
                <p className="text-xl sm:text-2xl font-extrabold text-rose-400 font-mono">
                  {outOfStockProducts.length}
                </p>
                <p className="text-[10px] text-rose-300/80 mt-1">Requires urgent restock</p>
              </div>
            </div>

            {/* Quick Actions Bar */}
            <div className="p-6 rounded-3xl bg-navy-900/80 border border-gold-500/30 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
              <div>
                <h3 className="font-serif text-lg text-ivory-50 font-bold">
                  Quick Store Actions
                </h3>
                <p className="text-xs text-ivory-400 mt-0.5">
                  Direct management shortcuts for your menswear catalog and fulfillment
                </p>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <button
                  onClick={handleOpenAddNewProduct}
                  className="px-5 py-2.5 bg-gold-gradient text-navy-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-gold-sm flex items-center gap-2 hover:opacity-95"
                >
                  <Plus className="w-4 h-4" /> Add New Product
                </button>
                <button
                  onClick={() => setActiveTab('products')}
                  className="px-4 py-2.5 bg-navy-950 text-gold-400 border border-gold-500/30 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-navy-800"
                >
                  View Products
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className="px-4 py-2.5 bg-navy-950 text-ivory-300 border border-white/10 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-navy-800"
                >
                  View Orders
                </button>
                <button
                  onClick={() => setActiveTab('inventory')}
                  className="px-4 py-2.5 bg-navy-950 text-ivory-300 border border-white/10 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-navy-800"
                >
                  Manage Inventory
                </button>
              </div>
            </div>

            {/* Recent Orders Stream */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 p-6 rounded-3xl bg-navy-900/60 border border-white/10 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <h3 className="font-serif text-base text-ivory-50 font-bold uppercase tracking-wider">
                    Recent Customer Orders Stream
                  </h3>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="text-xs text-gold-400 hover:underline flex items-center gap-1"
                  >
                    All Orders ({orders.length}) <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="divide-y divide-white/5">
                  {orders.slice(0, 5).map((ord) => (
                    <div key={ord.id} className="py-3.5 flex items-center justify-between text-xs">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-gold-400">{ord.orderNumber}</span>
                          <span className="text-ivory-100 font-semibold">{ord.customer.name}</span>
                        </div>
                        <p className="text-[11px] text-ivory-400 mt-0.5">
                          {ord.items.length} items • {ord.paymentMethod.toUpperCase()} • {formatDate(ord.createdAt)}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-mono font-bold text-ivory-100">{formatPrice(ord.total)}</span>
                        <span className="px-2.5 py-0.5 rounded text-[10px] uppercase font-bold bg-gold-500/15 text-gold-400 border border-gold-500/30">
                          {ord.orderStatus}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Showroom & Store Status */}
              <div className="lg:col-span-4 p-6 rounded-3xl bg-navy-900/60 border border-white/10 space-y-4">
                <h3 className="font-serif text-base text-ivory-50 font-bold uppercase tracking-wider pb-3 border-b border-white/10">
                  Store Operations & Showroom
                </h3>
                <div className="space-y-3 text-xs">
                  <div className="p-3.5 rounded-2xl bg-navy-950 border border-gold-500/30 space-y-1">
                    <p className="text-gold-400 font-bold uppercase tracking-wider text-[11px]">Showroom Address</p>
                    <p className="font-serif text-ivory-100 font-semibold">Villiyanur to Villupuram Road, Madagadipet</p>
                    <p className="text-[11px] text-ivory-400">Phone: +91 63740 83753 • Open Daily</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-navy-950 border border-white/10 space-y-1">
                    <p className="text-ivory-300 font-semibold text-[11px]">Active Promo Campaign</p>
                    <p className="font-mono text-gold-400 font-bold text-sm">PRIVILEGE20 (20% OFF)</p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-navy-950 border border-white/10 flex items-center justify-between">
                    <div>
                      <p className="text-ivory-300 font-semibold text-[11px]">Sample Mock Data</p>
                      <p className="text-[10px] text-ivory-500">Wipe to start 100% clean</p>
                    </div>
                    <button
                      onClick={clearAllProducts}
                      className="px-3 py-1.5 bg-rose-950/40 hover:bg-rose-900 text-rose-300 border border-rose-500/40 rounded-lg text-[11px] font-bold uppercase"
                    >
                      Clear Samples
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCT MANAGEMENT CATALOG */}
        {activeTab === 'products' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-xl text-ivory-50 font-bold uppercase tracking-wider">
                  Product Catalog ({filteredProducts.length})
                </h2>
                <p className="text-xs text-ivory-400 mt-0.5">
                  Manage real J SMARTZ menswear garments, pricing, sizes, and storefront publishing status
                </p>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={clearAllProducts}
                  className="px-3.5 py-2 bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-500/40 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5"
                  title="Clear all sample products and start with a clean empty catalog"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Clear Samples
                </button>

                <button
                  onClick={loadSampleProducts}
                  className="px-3.5 py-2 bg-navy-900 hover:bg-navy-800 text-ivory-300 border border-white/10 rounded-xl text-xs font-semibold uppercase tracking-wider transition-colors flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Restore Samples
                </button>

                <button
                  onClick={handleOpenAddNewProduct}
                  className="px-4 py-2 bg-gold-gradient text-navy-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-gold-sm flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" /> Add Product
                </button>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-navy-900/60 border border-white/10">
              <div className="relative">
                <Search className="w-4 h-4 text-gold-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Search by title, category, or SKU..."
                  className="w-full bg-navy-950 border border-white/15 text-xs pl-10 pr-4 py-2.5 rounded-xl text-ivory-100 focus:outline-none focus:border-gold-400"
                />
              </div>

              <select
                value={productCategoryFilter}
                onChange={(e) => setProductCategoryFilter(e.target.value)}
                className="bg-navy-950 border border-white/15 text-xs px-3.5 py-2.5 rounded-xl text-ivory-100 focus:outline-none focus:border-gold-400"
              >
                <option value="all">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.slug}>{c.name}</option>
                ))}
              </select>

              <select
                value={productStatusFilter}
                onChange={(e) => setProductStatusFilter(e.target.value)}
                className="bg-navy-950 border border-white/15 text-xs px-3.5 py-2.5 rounded-xl text-ivory-100 focus:outline-none focus:border-gold-400"
              >
                <option value="all">All Statuses</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            {/* Product Table / Empty State */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 px-6 rounded-3xl bg-navy-900/60 border border-gold-500/20 max-w-xl mx-auto space-y-4 shadow-2xl">
                <div className="w-14 h-14 rounded-2xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 mx-auto">
                  <Package className="w-7 h-7" />
                </div>
                <h3 className="font-serif text-2xl text-ivory-50 font-bold">
                  {products.length === 0 ? 'NO PRODUCTS ADDED YET' : 'NO MATCHING GARMENTS'}
                </h3>
                <p className="text-xs sm:text-sm text-ivory-300 max-w-md mx-auto">
                  {products.length === 0
                    ? 'Upload real dress images and publish your first J SMARTZ garment to display it on the customer storefront.'
                    : 'No garments match your active filters or search query.'}
                </p>
                <div className="pt-2">
                  <button
                    onClick={handleOpenAddNewProduct}
                    className="px-6 py-3 bg-gold-gradient text-navy-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-gold-sm hover:opacity-95 transition-opacity inline-flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> + ADD YOUR FIRST PRODUCT
                  </button>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-3xl border border-gold-500/20 bg-navy-900/60 shadow-2xl">
                <table className="w-full text-left text-xs">
                  <thead className="bg-navy-950 text-gold-400 uppercase tracking-wider font-semibold border-b border-gold-500/20">
                    <tr>
                      <th className="p-4">Product & Photos</th>
                      <th className="p-4">SKU & Category</th>
                      <th className="p-4">Price & Discount</th>
                      <th className="p-4">Total Stock</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Featured</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-ivory-200">
                    {filteredProducts.map((prod) => {
                      const totalStock = prod.sizes.reduce((acc, s) => acc + s.stock, 0);
                      const isDraft = prod.status === 'draft';
                      const isArchived = prod.status === 'archived';

                      return (
                        <tr key={prod.id} className="hover:bg-white/5 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={prod.images[0] || prod.primaryImage}
                                alt=""
                                className="w-12 h-14 object-cover rounded-lg bg-navy-950 border border-white/10 shrink-0"
                              />
                              <div>
                                <p className="font-semibold text-ivory-100 line-clamp-1">{prod.name}</p>
                                <p className="text-[10px] text-gold-400/90">{prod.images.length} photo{prod.images.length > 1 ? 's' : ''}</p>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <p className="font-mono text-gold-300 font-bold">{prod.sku}</p>
                            <p className="uppercase text-ivory-400 text-[11px]">{prod.categoryName}</p>
                          </td>
                          <td className="p-4">
                            <p className="font-mono font-bold text-gold-text">
                              {formatPrice(prod.discountPrice || prod.price)}
                            </p>
                            {prod.discountPrice && prod.discountPrice !== prod.price && (
                              <div className="flex items-center gap-1.5 text-[10px]">
                                <span className="text-ivory-500 line-through">{formatPrice(prod.price)}</span>
                                <span className="text-emerald-400 font-bold">
                                  {Math.round(((prod.price - prod.discountPrice) / prod.price) * 100)}% OFF
                                </span>
                              </div>
                            )}
                          </td>
                          <td className="p-4">
                            <span
                              className={`font-mono font-bold ${
                                totalStock === 0
                                  ? 'text-rose-400'
                                  : totalStock <= 5
                                  ? 'text-amber-400'
                                  : 'text-emerald-400'
                              }`}
                            >
                              {totalStock} in stock
                            </span>
                          </td>
                          <td className="p-4">
                            <span
                              className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                                isDraft
                                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                  : isArchived
                                  ? 'bg-navy-950 text-ivory-500 border border-white/10'
                                  : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              }`}
                            >
                              {prod.status || 'published'}
                            </span>
                          </td>
                          <td className="p-4">
                            {prod.featured ? (
                              <span className="text-emerald-400 font-bold flex items-center gap-1">
                                <Sparkles className="w-3 h-3 text-gold-400" /> Yes
                              </span>
                            ) : (
                              <span className="text-ivory-500">No</span>
                            )}
                          </td>
                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {/* View on storefront */}
                              <button
                                onClick={() => onNavigate('product-detail', { slug: prod.slug })}
                                className="p-2 text-ivory-400 hover:text-gold-400 transition-colors rounded-lg hover:bg-white/5"
                                title="View on Customer Website"
                              >
                                <Eye className="w-4 h-4" />
                              </button>

                              {/* Edit */}
                              <button
                                onClick={() => handleOpenEditProduct(prod)}
                                className="p-2 text-ivory-400 hover:text-gold-400 transition-colors rounded-lg hover:bg-white/5"
                                title="Edit Product"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>

                              {/* Duplicate */}
                              <button
                                onClick={() => handleDuplicateProduct(prod)}
                                className="p-2 text-ivory-400 hover:text-gold-400 transition-colors rounded-lg hover:bg-white/5"
                                title="Duplicate Product"
                              >
                                <Copy className="w-4 h-4" />
                              </button>

                              {/* Archive toggle */}
                              <button
                                onClick={() => {
                                  const newStat = prod.status === 'archived' ? 'published' : 'archived';
                                  updateProduct(prod.id, { status: newStat });
                                  showToast('Status Updated', `${prod.name} marked as ${newStat}`, 'info');
                                }}
                                className="p-2 text-ivory-400 hover:text-amber-400 transition-colors rounded-lg hover:bg-white/5"
                                title={prod.status === 'archived' ? 'Unarchive' : 'Archive'}
                              >
                                <Archive className="w-4 h-4" />
                              </button>

                              {/* Delete */}
                              <button
                                onClick={() => setProductToDelete(prod)}
                                className="p-2 text-ivory-400 hover:text-rose-400 transition-colors rounded-lg hover:bg-white/5"
                                title="Delete Product"
                              >
                                <Trash2 className="w-4 h-4" />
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
        )}

        {/* TAB 3: ADD / EDIT PRODUCT FORM */}
        {activeTab === 'add-product' && (
          <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <h2 className="font-serif text-xl sm:text-2xl text-ivory-50 font-bold">
                  {isEditing ? 'Edit J SMARTZ Garment' : 'Create & Publish New Garment'}
                </h2>
                <p className="text-xs text-ivory-400 mt-0.5">
                  Upload real dress photos, configure prices, manage sizes, and publish directly to the storefront
                </p>
              </div>

              <button
                onClick={() => setActiveTab('products')}
                className="px-4 py-2 bg-navy-900 text-ivory-300 hover:text-white border border-white/10 rounded-xl text-xs font-bold uppercase tracking-wider"
              >
                Cancel
              </button>
            </div>

            <div className="space-y-6 text-xs">
              {/* 1. PRODUCT PHOTOGRAPHY */}
              <div className="p-6 rounded-3xl bg-navy-900/80 border border-gold-500/30 space-y-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <label className="block font-serif text-base text-gold-400 font-bold uppercase tracking-wider">
                      1. Product Photography & Gallery (Actual Dress Images) *
                    </label>
                    <p className="text-xs text-ivory-400 mt-0.5">
                      Upload actual J SMARTZ garment photos (Main view, Front, Back, Side, Detail close-up, Model).
                    </p>
                  </div>
                  <span className="text-xs font-bold text-gold-300 px-3 py-1 bg-gold-500/10 rounded-full border border-gold-500/30">
                    {pImages.length} Image{pImages.length !== 1 ? 's' : ''} Ready
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col items-center justify-center gap-2 p-6 bg-navy-950 hover:bg-navy-900 text-gold-400 border-2 border-dashed border-gold-500/40 rounded-2xl cursor-pointer transition-all">
                    <Upload className="w-6 h-6" />
                    <span className="font-bold uppercase tracking-wider text-xs">
                      Choose Photos from Device
                    </span>
                    <span className="text-[11px] text-ivory-500">Supports JPG, PNG, WEBP (Multiple allowed)</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageFileUpload}
                      className="hidden"
                    />
                  </label>

                  <div className="flex flex-col justify-center gap-2 p-4 bg-navy-950 rounded-2xl border border-white/10">
                    <label className="text-[11px] text-ivory-400 font-semibold">Or Add Direct Image URL:</label>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        value={pCustomImageUrl}
                        onChange={(e) => setPCustomImageUrl(e.target.value)}
                        placeholder="https://images.unsplash.com/..."
                        className="flex-1 bg-navy-900 border border-white/15 rounded-xl px-3 py-2 text-ivory-100 font-mono text-xs focus:outline-none focus:border-gold-400"
                      />
                      <button
                        type="button"
                        onClick={handleAddImageUrl}
                        className="px-4 py-2 bg-navy-900 hover:bg-gold-500 hover:text-navy-950 text-gold-400 border border-gold-500/30 rounded-xl font-bold uppercase tracking-wider transition-colors"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                </div>

                {/* Previews Grid */}
                {pImages.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3 pt-2">
                    {pImages.map((img, idx) => (
                      <div
                        key={idx}
                        className="relative aspect-[3/4] rounded-2xl overflow-hidden border-2 border-gold-500/30 group bg-navy-950 shadow-md"
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />

                        {idx === 0 && (
                          <span className="absolute top-2 left-2 bg-gold-500 text-navy-950 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full shadow">
                            Primary Cover
                          </span>
                        )}

                        <div className="absolute inset-0 bg-navy-950/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1.5 p-2">
                          {idx !== 0 && (
                            <button
                              type="button"
                              onClick={() => handleSetPrimaryImage(idx)}
                              className="px-2 py-1 bg-gold-500 text-navy-950 text-[10px] font-bold rounded-lg uppercase tracking-wider"
                            >
                              Set Cover
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(idx)}
                            className="p-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-full"
                            title="Delete photo"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 2. BASIC DETAILS */}
              <div className="p-6 rounded-3xl bg-navy-900/80 border border-white/10 space-y-4">
                <h3 className="font-serif text-base text-gold-400 font-bold uppercase tracking-wider">
                  2. Garment Details & Categorization
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-ivory-300 font-semibold mb-1">Product Title *</label>
                    <input
                      type="text"
                      required
                      value={pName}
                      onChange={(e) => setPName(e.target.value)}
                      placeholder="e.g. Royal Oxford Formal Cutaway Shirt"
                      className="w-full bg-navy-950 border border-white/15 rounded-xl px-4 py-2.5 text-ivory-100 focus:outline-none focus:border-gold-400 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-ivory-300 font-semibold mb-1">Category *</label>
                    <div className="flex gap-2">
                      <select
                        value={pCategory}
                        onChange={(e) => {
                          setPCategory(e.target.value);
                          setPSku(generateNewSku(e.target.value));
                        }}
                        className="flex-1 bg-navy-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-ivory-100 focus:outline-none focus:border-gold-400 text-xs"
                      >
                        {categories.map((c) => (
                          <option key={c.id} value={c.slug}>{c.name}</option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => setShowCategoryModal(true)}
                        className="px-3 py-2 bg-navy-950 hover:bg-gold-500 hover:text-navy-950 text-gold-400 border border-gold-500/30 rounded-xl font-bold text-xs"
                      >
                        + New
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-ivory-300 font-semibold mb-1">Product SKU (Unique) *</label>
                    <input
                      type="text"
                      required
                      value={pSku}
                      onChange={(e) => setPSku(e.target.value.toUpperCase())}
                      placeholder="e.g. JSM-SHI-102"
                      className="w-full bg-navy-950 border border-white/15 rounded-xl px-4 py-2.5 text-ivory-100 font-mono focus:outline-none focus:border-gold-400 text-xs uppercase"
                    />
                  </div>

                  <div>
                    <label className="block text-ivory-300 font-semibold mb-1">Collection Tag</label>
                    <select
                      value={pCollection}
                      onChange={(e) => setPCollection(e.target.value)}
                      className="w-full bg-navy-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-ivory-100 focus:outline-none focus:border-gold-400 text-xs"
                    >
                      <option value="Signature Collection">Signature Collection</option>
                      <option value="Everyday Luxury">Everyday Luxury</option>
                      <option value="Atelier Black Tie">Atelier Black Tie</option>
                      <option value="Royal Heritage">Royal Heritage</option>
                      <option value="Summer Riviera">Summer Riviera</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-ivory-300 font-semibold mb-1">Product Status</label>
                    <select
                      value={pStatus}
                      onChange={(e) => setPStatus(e.target.value as any)}
                      className="w-full bg-navy-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-ivory-100 focus:outline-none focus:border-gold-400 text-xs"
                    >
                      <option value="published">Published (Visible on Storefront)</option>
                      <option value="draft">Draft (Admin Only)</option>
                      <option value="archived">Archived (Hidden)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* 3. PRICING */}
              <div className="p-6 rounded-3xl bg-navy-900/80 border border-white/10 space-y-4">
                <h3 className="font-serif text-base text-gold-400 font-bold uppercase tracking-wider">
                  3. Pricing & Discount Calculation
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                  <div>
                    <label className="block text-ivory-300 font-semibold mb-1">Regular MRP (₹) *</label>
                    <input
                      type="number"
                      required
                      min="1"
                      value={pPrice}
                      onChange={(e) => setPPrice(e.target.value)}
                      className="w-full bg-navy-950 border border-white/15 rounded-xl px-4 py-2.5 text-ivory-100 font-mono focus:outline-none focus:border-gold-400 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-ivory-300 font-semibold mb-1">Selling / Discount Price (₹)</label>
                    <input
                      type="number"
                      min="1"
                      value={pDiscountPrice}
                      onChange={(e) => setPDiscountPrice(e.target.value)}
                      className="w-full bg-navy-950 border border-white/15 rounded-xl px-4 py-2.5 text-ivory-100 font-mono focus:outline-none focus:border-gold-400 text-xs"
                    />
                  </div>

                  <div className="p-3.5 rounded-2xl bg-navy-950 border border-gold-500/30 text-center">
                    <span className="text-[10px] text-ivory-400 uppercase font-semibold block">Calculated Discount</span>
                    <span className="font-mono text-base font-extrabold text-gold-400">
                      {discountPercent > 0 ? `${discountPercent}% OFF` : 'No Discount'}
                    </span>
                  </div>
                </div>
              </div>

              {/* 4. SIZE MATRIX */}
              <div className="p-6 rounded-3xl bg-navy-900/80 border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-base text-gold-400 font-bold uppercase tracking-wider">
                    4. Available Sizes & Stock Quantities *
                  </h3>
                  <span className="text-xs text-ivory-400">
                    Total: <strong className="text-gold-300">{Object.entries(pSizeStocks).reduce((sum, [size, qty]) => pEnabledSizes[size as SizeOption] ? sum + qty : sum, 0)} Units</strong>
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                  {ALL_SIZES.map((size) => {
                    const isEnabled = pEnabledSizes[size];
                    const stock = pSizeStocks[size];

                    return (
                      <div
                        key={size}
                        className={`p-3 rounded-2xl border transition-all ${
                          isEnabled
                            ? 'bg-navy-950 border-gold-500/40'
                            : 'bg-navy-950/40 border-white/5 opacity-50'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <label className="flex items-center gap-1.5 cursor-pointer font-bold text-xs">
                            <input
                              type="checkbox"
                              checked={isEnabled}
                              onChange={(e) =>
                                setPEnabledSizes((prev) => ({ ...prev, [size]: e.target.checked }))
                              }
                              className="rounded border-white/20 bg-navy-900 text-gold-500 focus:ring-gold-500"
                            />
                            <span className="text-ivory-100">{size}</span>
                          </label>

                          <span
                            className={`text-[9px] font-bold uppercase ${
                              !isEnabled || stock === 0
                                ? 'text-rose-400'
                                : stock <= 3
                                ? 'text-amber-400'
                                : 'text-emerald-400'
                            }`}
                          >
                            {!isEnabled ? 'Disabled' : stock === 0 ? 'Out' : stock <= 3 ? 'Low' : 'In Stock'}
                          </span>
                        </div>

                        <input
                          type="number"
                          min="0"
                          disabled={!isEnabled}
                          value={stock}
                          onChange={(e) =>
                            setPSizeStocks((prev) => ({
                              ...prev,
                              [size]: Math.max(0, parseInt(e.target.value) || 0),
                            }))
                          }
                          placeholder="Stock"
                          className="w-full bg-navy-900 border border-white/15 rounded-xl px-2.5 py-1.5 text-center font-mono text-xs text-ivory-100 focus:outline-none focus:border-gold-400 disabled:opacity-30"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 5. COLOR SWATCHES */}
              <div className="p-6 rounded-3xl bg-navy-900/80 border border-white/10 space-y-4">
                <h3 className="font-serif text-base text-gold-400 font-bold uppercase tracking-wider">
                  5. Garment Color Swatches
                </h3>

                <div className="flex flex-wrap gap-2 mb-3">
                  {pColors.map((c, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-navy-950 border border-gold-500/30 text-xs"
                    >
                      <span className="w-3.5 h-3.5 rounded-full border border-white/40 shadow-sm" style={{ backgroundColor: c.hex }} />
                      <span className="font-semibold text-ivory-100">{c.name}</span>
                      <X
                        className="w-3.5 h-3.5 cursor-pointer text-ivory-400 hover:text-rose-400"
                        onClick={() => handleRemoveColor(idx)}
                      />
                    </span>
                  ))}
                </div>

                <div className="flex gap-2 items-center max-w-md">
                  <input
                    type="text"
                    value={newColorName}
                    onChange={(e) => setNewColorName(e.target.value)}
                    placeholder="e.g. Royal Maroon, Ivory White..."
                    className="flex-1 bg-navy-950 border border-white/15 rounded-xl px-3.5 py-2 text-ivory-100 text-xs focus:outline-none focus:border-gold-400"
                  />
                  <input
                    type="color"
                    value={newColorHex}
                    onChange={(e) => setNewColorHex(e.target.value)}
                    className="w-10 h-9 rounded-xl bg-navy-950 border border-white/15 cursor-pointer p-0.5"
                    title="Pick Color"
                  />
                  <button
                    type="button"
                    onClick={handleAddColor}
                    className="px-4 py-2 bg-navy-950 hover:bg-gold-500 hover:text-navy-950 text-gold-400 border border-gold-500/30 rounded-xl font-bold uppercase tracking-wider transition-colors text-xs"
                  >
                    + Add
                  </button>
                </div>
              </div>

              {/* 6. SPECIFICATIONS & DESCRIPTION */}
              <div className="p-6 rounded-3xl bg-navy-900/80 border border-white/10 space-y-4">
                <h3 className="font-serif text-base text-gold-400 font-bold uppercase tracking-wider">
                  6. Sartorial Specifications & Description
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-ivory-300 font-semibold mb-1">Fabric Specification *</label>
                    <input
                      type="text"
                      required
                      value={pFabric}
                      onChange={(e) => setPFabric(e.target.value)}
                      placeholder="e.g. 100% Egyptian Giza Cotton"
                      className="w-full bg-navy-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-ivory-100 text-xs focus:outline-none focus:border-gold-400"
                    />
                  </div>

                  <div>
                    <label className="block text-ivory-300 font-semibold mb-1">Fit & Silhouette *</label>
                    <input
                      type="text"
                      required
                      value={pFit}
                      onChange={(e) => setPFit(e.target.value)}
                      placeholder="e.g. Contemporary Slim Fit"
                      className="w-full bg-navy-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-ivory-100 text-xs focus:outline-none focus:border-gold-400"
                    />
                  </div>

                  <div>
                    <label className="block text-ivory-300 font-semibold mb-1">Pattern & Weave</label>
                    <input
                      type="text"
                      value={pPattern}
                      onChange={(e) => setPPattern(e.target.value)}
                      placeholder="e.g. Solid Royal Weave"
                      className="w-full bg-navy-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-ivory-100 text-xs focus:outline-none focus:border-gold-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-ivory-300 font-semibold mb-1">Product Description</label>
                  <textarea
                    rows={3}
                    value={pDescription}
                    onChange={(e) => setPDescription(e.target.value)}
                    placeholder="Detailed description for customer details page..."
                    className="w-full bg-navy-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-ivory-100 text-xs focus:outline-none focus:border-gold-400"
                  />
                </div>

                <div>
                  <label className="block text-ivory-300 font-semibold mb-1">Care Instructions</label>
                  <input
                    type="text"
                    value={pCare}
                    onChange={(e) => setPCare(e.target.value)}
                    placeholder="e.g. Dry clean recommended. Warm iron."
                    className="w-full bg-navy-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-ivory-100 text-xs focus:outline-none focus:border-gold-400"
                  />
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="featuredToggle"
                    checked={pFeatured}
                    onChange={(e) => setPFeatured(e.target.checked)}
                    className="rounded border-white/20 bg-navy-950 text-gold-500 focus:ring-gold-500"
                  />
                  <label htmlFor="featuredToggle" className="text-ivory-300 cursor-pointer font-semibold">
                    Show in Featured Collection on Storefront Homepage
                  </label>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex items-center justify-between p-6 rounded-3xl bg-navy-900 border border-gold-500/30">
                <button
                  type="button"
                  onClick={() => setActiveTab('products')}
                  className="px-5 py-2.5 text-ivory-400 hover:text-white font-bold uppercase tracking-wider text-xs"
                >
                  Cancel
                </button>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleSaveProduct('draft')}
                    className="px-5 py-2.5 bg-navy-950 hover:bg-navy-850 text-ivory-300 border border-white/10 font-bold uppercase tracking-wider text-xs rounded-xl transition-colors"
                  >
                    SAVE AS DRAFT
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSaveProduct('published')}
                    className="px-7 py-3 bg-gold-gradient text-navy-950 font-extrabold uppercase tracking-[0.15em] text-xs rounded-xl shadow-gold-sm hover:opacity-95 transition-all flex items-center gap-2"
                  >
                    <Check className="w-4 h-4" />
                    <span>PUBLISH PRODUCT</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ORDERS FULFILLMENT */}
        {activeTab === 'orders' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-xl text-ivory-50 font-bold uppercase tracking-wider">
                  Live Customer Orders ({filteredOrders.length})
                </h2>
                <p className="text-xs text-ivory-400 mt-0.5">
                  Update customer order fulfillment stages and dispatch timeline in real-time
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-ivory-400">Status:</span>
                <select
                  value={orderFilterStatus}
                  onChange={(e) => setOrderFilterStatus(e.target.value)}
                  className="bg-navy-950 border border-white/15 text-ivory-100 text-xs px-3.5 py-2 rounded-xl focus:outline-none focus:border-gold-400"
                >
                  <option value="all">All Orders</option>
                  <option value="placed">Order Placed</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="packed">Packed</option>
                  <option value="shipped">Shipped</option>
                  <option value="out_for_delivery">Out for Delivery</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div className="overflow-x-auto rounded-3xl border border-gold-500/20 bg-navy-900/60 shadow-2xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-navy-950 text-gold-400 uppercase tracking-wider font-semibold border-b border-gold-500/20">
                  <tr>
                    <th className="p-4">Order ID & Date</th>
                    <th className="p-4">Customer & Phone</th>
                    <th className="p-4">Products</th>
                    <th className="p-4">Total</th>
                    <th className="p-4">Payment</th>
                    <th className="p-4">Order Status</th>
                    <th className="p-4">Update Fulfillment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-ivory-200">
                  {filteredOrders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4">
                        <span className="font-mono font-bold text-gold-300 text-sm block">{ord.orderNumber}</span>
                        <span className="text-[11px] text-ivory-500">{formatDate(ord.createdAt)}</span>
                      </td>
                      <td className="p-4">
                        <p className="font-semibold text-ivory-100">{ord.customer.name}</p>
                        <p className="text-[11px] text-ivory-400 font-mono">{ord.customer.phone}</p>
                        <p className="text-[10px] text-ivory-500 truncate max-w-xs">{ord.shippingAddress.city}, {ord.shippingAddress.pincode}</p>
                      </td>
                      <td className="p-4">
                        <p className="font-bold text-ivory-100">{ord.items.length} garment{ord.items.length > 1 ? 's' : ''}</p>
                        <div className="text-[11px] text-ivory-400 line-clamp-1">
                          {ord.items.map((i) => `${i.quantity}x ${i.product.name} (${i.selectedSize})`).join(', ')}
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="font-mono font-extrabold text-gold-text text-sm block">{formatPrice(ord.total)}</span>
                      </td>
                      <td className="p-4">
                        <span className="uppercase font-semibold text-[11px] text-ivory-300 block">{ord.paymentMethod}</span>
                        <span className="text-[10px] text-emerald-400 uppercase font-bold">{ord.paymentStatus}</span>
                      </td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-gold-500/15 text-gold-400 border border-gold-500/30">
                          {ord.orderStatus}
                        </span>
                      </td>
                      <td className="p-4">
                        <select
                          value={ord.orderStatus}
                          onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                          className="bg-navy-950 border border-gold-500/40 text-gold-300 text-xs px-2.5 py-1.5 rounded-xl focus:outline-none"
                        >
                          <option value="placed">Order Placed</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="packed">Packed</option>
                          <option value="shipped">Shipped</option>
                          <option value="out_for_delivery">Out for Delivery</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: INVENTORY & STOCK LEVELS */}
        {activeTab === 'inventory' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-xl text-ivory-50 font-bold uppercase tracking-wider">
                  Inventory & Stock Levels
                </h2>
                <p className="text-xs text-ivory-400 mt-0.5">
                  Monitor size-level inventories, low stock warnings, and quick restock actions
                </p>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-gold-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={inventorySearch}
                  onChange={(e) => setInventorySearch(e.target.value)}
                  placeholder="Search SKU or garment..."
                  className="w-full bg-navy-950 border border-white/15 text-xs pl-9 pr-4 py-2 rounded-xl text-ivory-100 focus:outline-none focus:border-gold-400"
                />
              </div>
            </div>

            {filteredInventory.length === 0 ? (
              <div className="text-center py-16 px-6 rounded-3xl bg-navy-900/60 border border-gold-500/20 max-w-xl mx-auto space-y-3">
                <Package className="w-10 h-10 text-gold-400 mx-auto" />
                <h3 className="font-serif text-xl text-ivory-50 font-bold">No Inventory Records</h3>
                <p className="text-xs text-ivory-300">Upload your garments to monitor stock levels.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredInventory.map((prod) => {
                  const totalStock = prod.sizes.reduce((acc, s) => acc + s.stock, 0);

                  return (
                    <div
                      key={prod.id}
                      className="p-5 rounded-3xl bg-navy-900/70 border border-white/10 flex flex-col justify-between space-y-4 shadow-xl"
                    >
                      <div className="flex items-center gap-3.5">
                        <img
                          src={prod.images[0] || prod.primaryImage}
                          alt=""
                          className="w-14 h-16 object-cover rounded-xl bg-navy-950 border border-white/10"
                        />
                        <div>
                          <h4 className="font-serif text-sm text-ivory-100 font-bold line-clamp-1">{prod.name}</h4>
                          <p className="text-xs text-gold-400 uppercase font-semibold">{prod.categoryName}</p>
                          <p className="text-[11px] text-ivory-400 font-mono">SKU: {prod.sku}</p>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-xs mb-2">
                          <span className="text-ivory-300 font-semibold">Size Quantities:</span>
                          <span className="font-mono font-bold text-gold-300">Total: {totalStock}</span>
                        </div>

                        <div className="grid grid-cols-3 gap-1.5 text-xs font-mono">
                          {prod.sizes.map((s) => (
                            <div
                              key={s.size}
                              className={`p-2 rounded-xl text-center border ${
                                s.stock === 0
                                  ? 'bg-rose-950/40 border-rose-500/30 text-rose-300'
                                  : s.stock <= 3
                                  ? 'bg-amber-950/40 border-amber-500/30 text-amber-300'
                                  : 'bg-navy-950 border-white/10 text-ivory-200'
                              }`}
                            >
                              <span className="font-bold">{s.size}:</span> {s.stock}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/10 flex gap-2">
                        <button
                          onClick={() => {
                            const restocked = prod.sizes.map((s) => ({ ...s, stock: s.stock + 10 }));
                            updateProduct(prod.id, { sizes: restocked, inStock: true });
                            showToast('Restocked +10', `Added 10 units to all sizes of ${prod.name}`, 'gold');
                          }}
                          className="flex-1 py-2 bg-navy-950 hover:bg-gold-500 hover:text-navy-950 text-gold-400 border border-gold-500/30 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
                        >
                          + Restock +10 to All
                        </button>
                        <button
                          onClick={() => handleOpenEditProduct(prod)}
                          className="px-3 py-2 bg-navy-950 hover:bg-white/10 text-ivory-300 border border-white/10 rounded-xl"
                          title="Edit Product"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 6: CATEGORIES */}
        {activeTab === 'categories' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-xl text-ivory-50 font-bold uppercase tracking-wider">
                  Menswear Categories ({categories.length})
                </h2>
                <p className="text-xs text-ivory-400 mt-0.5">Manage store categories and image banners</p>
              </div>

              <button
                onClick={() => setShowCategoryModal(true)}
                className="px-4 py-2 bg-gold-gradient text-navy-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-gold-sm flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Create Category
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-3xl overflow-hidden bg-navy-900/70 border border-gold-500/20 flex flex-col justify-between shadow-xl"
                >
                  <div className="relative aspect-[4/3] bg-navy-950">
                    <img src={cat.image} alt="" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 font-serif font-bold text-base text-ivory-100">
                      {cat.name}
                    </span>
                  </div>
                  <div className="p-4 space-y-3">
                    <p className="text-xs text-ivory-300 line-clamp-2">{cat.description}</p>
                    <div className="flex items-center justify-between text-xs pt-2 border-t border-white/10">
                      <span className="text-gold-400 font-mono">
                        {products.filter((p) => p.category === cat.slug).length} Products
                      </span>
                      <button
                        onClick={() => deleteCategory(cat.id)}
                        className="text-ivory-400 hover:text-rose-400"
                        title="Delete Category"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 7: CUSTOMERS */}
        {activeTab === 'customers' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-xl text-ivory-50 font-bold uppercase tracking-wider">
                  Registered Patrons & Customers ({customersList.length})
                </h2>
                <p className="text-xs text-ivory-400 mt-0.5">
                  View customer profiles, order frequencies, and lifetime value
                </p>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-gold-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={customerSearch}
                  onChange={(e) => setCustomerSearch(e.target.value)}
                  placeholder="Search customer name, email..."
                  className="w-full bg-navy-950 border border-white/15 text-xs pl-9 pr-4 py-2 rounded-xl text-ivory-100 focus:outline-none focus:border-gold-400"
                />
              </div>
            </div>

            <div className="overflow-x-auto rounded-3xl border border-gold-500/20 bg-navy-900/60 shadow-2xl">
              <table className="w-full text-left text-xs">
                <thead className="bg-navy-950 text-gold-400 uppercase tracking-wider font-semibold border-b border-gold-500/20">
                  <tr>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Contact Phone</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Orders Placed</th>
                    <th className="p-4">Lifetime Spend</th>
                    <th className="p-4">Last Active</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-ivory-200">
                  {filteredCustomers.map((c, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 font-bold">
                            {c.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-ivory-100">{c.name}</p>
                            <p className="text-[11px] text-ivory-400">{c.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 font-mono text-ivory-300">
                        {c.phone}
                      </td>
                      <td className="p-4 text-ivory-300">
                        {c.city || 'Bengaluru'}
                      </td>
                      <td className="p-4">
                        <span className="font-mono font-bold text-gold-300">
                          {c.totalOrders} order{c.totalOrders !== 1 ? 's' : ''}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="font-mono font-extrabold text-gold-text">
                          {formatPrice(c.totalSpent)}
                        </span>
                      </td>
                      <td className="p-4 text-ivory-400 text-[11px]">
                        {formatDate(c.lastOrderDate)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 8: OFFERS & PROMOTIONS */}
        {activeTab === 'offers' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-serif text-xl text-ivory-50 font-bold uppercase tracking-wider">
                  Promotional Coupons & Privilege Codes
                </h2>
                <p className="text-xs text-ivory-400 mt-0.5">Activate or configure store discount coupons</p>
              </div>

              <button
                onClick={() => setShowOfferModal(true)}
                className="px-4 py-2 bg-gold-gradient text-navy-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-gold-sm flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Create Coupon
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {offers.map((off) => (
                <div
                  key={off.id}
                  className="p-6 rounded-3xl bg-navy-900/70 border border-gold-500/30 flex flex-col justify-between space-y-4 shadow-xl"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="font-mono text-lg font-bold text-gold-400">{off.code}</span>
                      <h3 className="font-serif text-base text-ivory-100 font-bold mt-1">{off.title}</h3>
                      <p className="text-xs text-ivory-300 mt-1">{off.description}</p>
                    </div>

                    <button
                      onClick={() => toggleOfferActive(off.id)}
                      className={`px-3 py-1 rounded-full text-xs font-bold uppercase transition-colors ${
                        off.isActive
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                          : 'bg-navy-950 text-ivory-500 border border-white/10'
                      }`}
                    >
                      {off.isActive ? 'Active' : 'Inactive'}
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs text-ivory-400">
                    <span>Min Spend: <strong>₹{off.minSpend}</strong></span>
                    <button
                      onClick={() => deleteOffer(off.id)}
                      className="text-ivory-400 hover:text-rose-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 9: STORE OPERATIONS & SETTINGS */}
        {activeTab === 'settings' && (
          <div className="max-w-3xl space-y-6 animate-in fade-in duration-300">
            <div>
              <h2 className="font-serif text-xl text-ivory-50 font-bold uppercase tracking-wider">
                Store Operations & Configuration
              </h2>
              <p className="text-xs text-ivory-400 mt-0.5">Showroom contact, security, and catalog preferences</p>
            </div>

            <div className="p-6 rounded-3xl bg-navy-900/80 border border-gold-500/30 space-y-4">
              <h3 className="font-serif text-base text-gold-400 font-bold">Flagship Showroom Contact</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-navy-950 border border-white/10 space-y-1">
                  <span className="text-ivory-400 block font-semibold">Store Address</span>
                  <span className="text-ivory-100 font-serif font-bold text-sm block">Villiyanur to Villupuram Road, Madagadipet</span>
                </div>
                <div className="p-4 rounded-2xl bg-navy-950 border border-white/10 space-y-1">
                  <span className="text-ivory-400 block font-semibold">Direct Concierge Phone</span>
                  <span className="text-gold-400 font-mono font-bold text-sm block">+91 63740 83753</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-navy-900/80 border border-white/10 space-y-4 text-xs">
              <h3 className="font-serif text-base text-ivory-100 font-bold">Authentication Security</h3>
              <p className="text-ivory-400">
                Logged in as: <strong className="text-gold-400 font-mono">{user?.email || 'admin@jsmartz.com'}</strong>
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    adminLogout();
                    onNavigate('admin/login');
                  }}
                  className="px-5 py-2.5 bg-rose-950/40 hover:bg-rose-900 text-rose-300 border border-rose-500/40 rounded-xl font-bold uppercase tracking-wider"
                >
                  Logout of Admin Session
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* MODAL: DELETE PRODUCT CONFIRMATION */}
      {productToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/85 backdrop-blur-md">
          <div className="w-full max-w-md bg-navy-900 border border-rose-500/40 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>

            <div className="text-center space-y-1">
              <h3 className="font-serif text-lg text-ivory-50 font-bold">
                Are you sure you want to delete this product?
              </h3>
              <p className="text-xs text-ivory-300">
                "{productToDelete.name}" (SKU: {productToDelete.sku}) will be permanently removed from your catalog.
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setProductToDelete(null)}
                className="flex-1 py-2.5 bg-navy-950 text-ivory-300 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-navy-850"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider shadow-lg"
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: CREATE CATEGORY */}
      {showCategoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-navy-900 border border-gold-500/40 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-serif text-base text-ivory-50 font-bold uppercase">Create Category</h3>
              <button onClick={() => setShowCategoryModal(false)} className="text-ivory-400 hover:text-gold-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-4 text-xs">
              <div>
                <label className="block text-ivory-300 font-semibold mb-1">Category Name *</label>
                <input
                  type="text"
                  required
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  placeholder="e.g. Ethnic & Indo-Western"
                  className="w-full bg-navy-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-ivory-100 focus:outline-none focus:border-gold-400"
                />
              </div>
              <div>
                <label className="block text-ivory-300 font-semibold mb-1">Banner Image URL</label>
                <input
                  type="url"
                  value={catImage}
                  onChange={(e) => setCatImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-navy-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-ivory-100 font-mono focus:outline-none focus:border-gold-400"
                />
              </div>
              <div>
                <label className="block text-ivory-300 font-semibold mb-1">Description</label>
                <textarea
                  rows={2}
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                  placeholder="Short description of this luxury line..."
                  className="w-full bg-navy-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-ivory-100 focus:outline-none focus:border-gold-400"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCategoryModal(false)}
                  className="px-4 py-2 text-ivory-400 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gold-gradient text-navy-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-gold-sm"
                >
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: CREATE OFFER */}
      {showOfferModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-navy-900 border border-gold-500/40 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-serif text-base text-ivory-50 font-bold uppercase">Create Privilege Coupon</h3>
              <button onClick={() => setShowOfferModal(false)} className="text-ivory-400 hover:text-gold-400">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveOffer} className="space-y-4 text-xs">
              <div>
                <label className="block text-ivory-300 font-semibold mb-1">Coupon Code *</label>
                <input
                  type="text"
                  required
                  value={offCode}
                  onChange={(e) => setOffCode(e.target.value)}
                  placeholder="e.g. FESTIVE20"
                  className="w-full bg-navy-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-ivory-100 font-mono uppercase focus:outline-none focus:border-gold-400"
                />
              </div>
              <div>
                <label className="block text-ivory-300 font-semibold mb-1">Title *</label>
                <input
                  type="text"
                  required
                  value={offTitle}
                  onChange={(e) => setOffTitle(e.target.value)}
                  placeholder="e.g. Festive Sartorial Privilege 20% OFF"
                  className="w-full bg-navy-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-ivory-100 focus:outline-none focus:border-gold-400"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-ivory-300 font-semibold mb-1">Discount (%)</label>
                  <input
                    type="number"
                    required
                    value={offDiscount}
                    onChange={(e) => setOffDiscount(e.target.value)}
                    className="w-full bg-navy-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-ivory-100 font-mono focus:outline-none focus:border-gold-400"
                  />
                </div>
                <div>
                  <label className="block text-ivory-300 font-semibold mb-1">Min Spend (₹)</label>
                  <input
                    type="number"
                    required
                    value={offMinSpend}
                    onChange={(e) => setOffMinSpend(e.target.value)}
                    className="w-full bg-navy-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-ivory-100 font-mono focus:outline-none focus:border-gold-400"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowOfferModal(false)}
                  className="px-4 py-2 text-ivory-400 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-gold-gradient text-navy-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-gold-sm"
                >
                  Save Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
