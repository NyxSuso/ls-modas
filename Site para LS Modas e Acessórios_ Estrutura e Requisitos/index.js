}

// Página inicial
router.get('/', (req, res) => {
  const productsData = loadProducts();
  const categoriesData = loadCategories();
  
  const featuredProducts = productsData.products.filter(p => p.featured && p.active);
  const recentProducts = productsData.products
    .filter(p => p.active)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 6);

  res.render('index', {
    title: 'Página Inicial',
    featuredProducts,
    recentProducts,
    categories: categoriesData.categories
  });
});

// Loja online
router.get('/loja', (req, res) => {
  const productsData = loadProducts();
  const categoriesData = loadCategories();
