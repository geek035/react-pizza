import { Menu, MenuItem, MenuWrapper, StyledMenuIcon } from './dropdown-menu.styles';
import { ReactNode } from 'react';

type AppDropDownMenuStyleProps = {};

export type AppDropDownMenuProps = AppDropDownMenuStyleProps & {
	open: boolean;
	items: string[];
	children: ReactNode;
};

const AppDropDownMenu = ({ items, children, open }: AppDropDownMenuProps) => {
	const selectedIndex = 0;

	return (
		<MenuWrapper>
			<StyledMenuIcon $open={open} />
			{children}
			{open && (
				<Menu>
					{items.map((item, index) => (
						<MenuItem key={item} $selected={index === selectedIndex}>
							{item}
						</MenuItem>
					))}
				</Menu>
			)}
		</MenuWrapper>
	);
};

export default AppDropDownMenu;
