import { BrowserRouter, Route, Routes } from 'react-router';
import { ThemeProvider } from 'styled-components';

import Cart from '@pages/Cart/Cart';
import Home from '@pages/Home/Home';

import Layout from '@components/Layout/Layout';

import GlobalStyles from '@utils/styles/global';
import ResetStyles from '@utils/styles/reset';
import theme from '@utils/styles/theme';

const App = () => {
	return (
		<ThemeProvider theme={theme}>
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
		</ThemeProvider>
	);
};

export default App;
