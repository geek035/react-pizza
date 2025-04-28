import ArrowIcon from '@assets/icons/arrow-icon.svg';
import { ReactNode } from 'react';
import styled, { css } from 'styled-components';

type AppDropDownMenuStyleProps = {};

export type AppDropDownMenuProps = AppDropDownMenuStyleProps & {
	open: boolean;
	items: string[];
	children: ReactNode;
};

const MenuWrapper = styled.div`
	position: relative;
	width: fit-content;

	cursor: pointer;

	display: flex;
	align-items: center;
`;

const StyledMenuIcon = styled(ArrowIcon)<{ $open: boolean }>`
	margin-right: 7px;
	${({ $open }) =>
		!$open &&
		css`
			transform: rotate(180deg);
			transform-origin: center;
		`}
`;

const MenuItem = styled.li<{ $selected?: boolean }>`
	font-size: 14px;
	cursor: pointer;

	padding: 0 14px 0 14px;

	transition:
		background-color 0.5s ease-out,
		color 0.5s ease-out;

	&:hover {
		background-color: ${({ theme }) => theme.colorsThemes.primary.hover};
		color: ${({ $selected, theme }) => $selected && theme.solidColors.white};
	}

	${({ $selected, theme }) =>
		$selected &&
		css`
			font-weight: 700;
			color: ${theme.colorsThemes.primary.default};
		`};
`;

const Menu = styled.ul`
	position: absolute;
	top: 2em;
	right: 0;
	z-index: 1;

	cursor: auto;

	width: fit-content;
	padding: 10px 0 10px 0;

	background-color: ${({ theme }) => theme.solidColors.white};
	border-radius: 10px;
	box-shadow: 0px 5px 15px 0px #00000017;
`;

const AppDropDownMenu = ({ items, children, open }: AppDropDownMenuProps) => {
	const selectedIndex = 0;

	return (
		<MenuWrapper>
			<StyledMenuIcon $open={open} />
			{children}
			{open && (
				<Menu>
					{items.map((item, index) => (
						<MenuItem $selected={index === selectedIndex}>{item}</MenuItem>
					))}
				</Menu>
			)}
		</MenuWrapper>
	);
};

export default AppDropDownMenu;
