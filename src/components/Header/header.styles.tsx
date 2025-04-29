import { Link } from 'react-router';
import styled from 'styled-components';

import AppButton from '@components/ui/AppButton';

import screenBreackpoints from '@utils/styles/screnn-sizes';

export const Header = styled.header`
	display: flex;
	align-items: center;
	gap: 17px;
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

export const AlignItemsSpan = styled.span`
	display: flex;
	gap: 8px;
	align-items: center;
`;
