class ShopController {
	renderHome(req, res) {
		res.render('shop/home', { title: 'Shop' });
	}
}

module.exports = new ShopController();