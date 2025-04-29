import styled from 'styled-components';

export const PizzaCardToogleItems = styled.ul`
	display: flex;
	flex-direction: column;
	gap: 7px;

	width: 100%;

	padding: 7px 6px;

	border-radius: 10px;
	background-color: ${({ theme }) => theme.solidColors.lightBlue};
`;

export const Card = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;

	width: 280px;
	min-height: 459px;
`;

export const PizzaImage = styled.img`
	width: 260px;
	height: 260px;
	object-fit: cover;
`;

export const PizzaName = styled.h4`
	font-size: 20px;
	font-weight: 800;
	text-align: center;
`;

export const PizzaInfo = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;

	width: 100%;
`;

export const PizzaPrice = styled.span`
	font-size: 22px;
	font-weight: 700;
`;
