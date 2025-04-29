import styled from 'styled-components';

export const CartItemInfoWrapper = styled.div`
	display: flex;
	align-items: center;
	gap: 15px;
	width: 100%;
	max-width: 375px;
`;

export const CartItemInfoText = styled.div`
	display: flex;
	flex-direction: column;
	gap: 3px;
`;

export const CartItemInfoImage = styled.img`
	width: 80px;
	height: 80px;
	object-fit: cover;
`;
export const CartItemInfoTitle = styled.p`
	font-size: 22px;
	font-weight: 700;
`;

export const CartItemInfoDescription = styled.p`
	font-size: 18px;
	color: #8d8d8d;
`;
