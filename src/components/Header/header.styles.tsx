import { Link } from 'react-router';
import styled from 'styled-components';

import AppButton from '@components/ui/AppButton';

import screenBreackpoints from '@utils/styles/screnn-sizes';

export const Header = styled.header`
	display: flex;
	align-items: center;
	height: 137px;

	gap: 17px;

	border-bottom: solid 1px #f6f6f6;

	padding: 8px;

	@media screen and (min-width: ${screenBreackpoints.md}) {
		padding: 16px;
	}

	@media screen and (min-width: ${screenBreackpoints.lg}) {
		padding: 0px 38px 0px 77px;
	}
`;

export const HeaderLinkWrapper = styled(Link)`
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 17px;

	color: inherit;
	text-decoration: none;
`;

export const TextLogoWrapper = styled.div`
	display: none;

	@media screen and (min-width: ${screenBreackpoints.sm}) {
		display: flex;
		flex-direction: column;
	}
`;

export const TextLogo = styled.p`
	font-size: 24px;
	font-weight: 800;
	text-transform: uppercase;
`;

export const DescriptionLogo = styled.p`
	color: ${({ theme }) => theme.solidColors.grey};
	text-transform: lowercase;
`;

export const CartLink = styled(Link)`
	margin-left: auto;
`;

export const CartButton = styled(AppButton)`
	gap: 13px;
`;

export const DividerItemsSpan = styled.span`
	display: flex;
	align-items: center;
	height: 25px;

	padding-right: 13px;

	border-right: solid 1px #ffffff40;
`;

export const AlignItemsSpan = styled.span`
	display: flex;
	gap: 8px;
	align-items: center;

	padding-left: 13px;
`;
