import { StyledAppWrapper } from './Layout.styled';
import { Outlet } from 'react-router';

import { AppHeader } from '@components/Header';

export const Layout = () => {
	return (
		<StyledAppWrapper>
			<AppHeader orderPrice={520} goodsQuntity={3}></AppHeader>
			<Outlet />
		</StyledAppWrapper>
	);
};

export default Layout;
