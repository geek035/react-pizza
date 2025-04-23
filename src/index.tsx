import ReactDom from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import { ThemeProvider } from 'styled-components';

import Cart from '@pages/Cart/Cart';
import Home from '@pages/Home/Home';

import App from '@components/App/App';

import GlobalStyles from '@utils/styles/global';
import ResetStyles from '@utils/styles/reset';
import theme from '@utils/styles/theme';

const container = document.getElementById('root');
const root = ReactDom.createRoot(container);

root.render(
	<ThemeProvider theme={theme}>
		<ResetStyles />
		<GlobalStyles />
		<BrowserRouter>
			<Routes>
				<Route path='/' element={<App />}>
					<Route index element={<Home />} />
					<Route path='cart' element={<Cart />} />
				</Route>
			</Routes>
		</BrowserRouter>
	</ThemeProvider>
);
