import { AppWrapper } from './layout.styles';
import { Outlet } from 'react-router';

import AppHeader from '@components/Header';

const Layout = () => {
	return (
		<AppWrapper>
			<AppHeader orderPrice={520} goodsQuntity={3}></AppHeader>
			<Outlet />
		</AppWrapper>
	);
};

export default Layout;
