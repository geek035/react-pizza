import { CartProvider } from '@context/CartContext/CartContext';
import { GlobalStyles } from '@styles/GlobalStyles';
import { ResetStyles } from '@styles/ResetStyles';
import { theme } from '@styles/theme';
import { BrowserRouter, Route, Routes } from 'react-router';
import { ThemeProvider } from 'styled-components';

import { Cart } from '@pages/Cart';
import { Home } from '@pages/Home';

import { Layout } from '@components/Layout';

export const App = () => {
	return (
		<ThemeProvider theme={theme}>
			<CartProvider>
				<ResetStyles />
				<GlobalStyles />
				<BrowserRouter>
					<Routes>
						<Route path='/' element={<Layout />}>
							<Route index element={<Home />} />
							<Route path='cart' element={<Cart />} />
						</Route>
					</Routes>
				</BrowserRouter>
			</CartProvider>
		</ThemeProvider>
	);
};
