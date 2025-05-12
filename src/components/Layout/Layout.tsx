import { StyledAppWrapper } from './Layout.styled';
import { UserCart, getUserCart } from '@api/CartService/getUserCart';
import { CartContext } from '@context/CartContext';
import { useEffect, useState } from 'react';
import { Outlet } from 'react-router';

import { AppHeader } from '@components/Header';

export const Layout = () => {
	const [userCart, setUserCart] = useState<UserCart[]>([]);

	useEffect(() => {
		const fetchCart = async () => {
			const response = await getUserCart();
			setUserCart(response);
		};

		fetchCart();
	}, []);

	const orderPrice = userCart.reduce((sum, item) => sum + item.quantity * item.price, 0);
	const goodsQuntity = userCart.reduce((sum, item) => sum + item.quantity, 0);

	return (
		<CartContext value={userCart}>
			<StyledAppWrapper>
				<AppHeader orderPrice={orderPrice} goodsQuntity={goodsQuntity}></AppHeader>
				<Outlet />
			</StyledAppWrapper>
		</CartContext>
	);
};

export default Layout;
