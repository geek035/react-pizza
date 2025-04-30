import {
	StyledMenu,
	StyledMenuIcon,
	StyledMenuItem,
	StyledMenuWrapper,
} from './dropdown-menu.styles';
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
		<StyledMenuWrapper>
			<StyledMenuIcon $open={open} />
			{children}
			{open && (
				<StyledMenu>
					{items.map((item, index) => (
						<StyledMenuItem key={item} $selected={index === selectedIndex}>
							{item}
						</StyledMenuItem>
					))}
				</StyledMenu>
			)}
		</StyledMenuWrapper>
	);
};

export default AppDropDownMenu;
