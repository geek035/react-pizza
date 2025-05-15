import {
	StyledMenu,
	StyledMenuIcon,
	StyledMenuItem,
	StyledMenuWrapper,
} from './AppDropdownMenu.styled';
import { ReactNode, useState } from 'react';

export type AppDropDownMenuProps = {
	items: string[];
	selected: string;
	children: ReactNode;
	onSelect: (item: string) => void;
};

export const AppDropDownMenu = ({ items, children, selected, onSelect }: AppDropDownMenuProps) => {
	const [isOpen, setIsOpen] = useState(false);

	return (
		<StyledMenuWrapper onClick={() => setIsOpen(!isOpen)}>
			<StyledMenuIcon $open={isOpen} />
			{children}
			{isOpen && (
				<StyledMenu>
					{items.map((item) => (
						<StyledMenuItem key={item} onClick={() => onSelect(item)} $selected={item === selected}>
							{item}
						</StyledMenuItem>
					))}
				</StyledMenu>
			)}
		</StyledMenuWrapper>
	);
};
