import styled from 'styled-components';

export const StyledPizzaCardToogleItems = styled.div`
	display: flex;
	flex-direction: column;
	gap: 7px;

	width: 100%;
	min-height: 85px;

	padding: 7px 6px;

	margin-top: 22px;
	margin-bottom: 17px;

	border-radius: 10px;
	background-color: ${({ theme }) => theme.solidColors.lightBlue};
`;

export const StyledCard = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;

	position: relative;

	width: 280px;
	min-height: 459px;
`;

export const StyledPizzaImage = styled.img`
	width: 260px;
	height: 260px;
	object-fit: cover;
`;

export const StyledPizzaName = styled.h4`
	font-size: 20px;
	font-weight: 800;
	text-align: center;
`;

export const StyledPizzaInfo = styled.div`
	display: flex;
	align-items: center;
	justify-content: space-between;

	width: 100%;
`;

export const StyledPizzaPrice = styled.span`
	font-size: 22px;
	font-weight: 700;
`;
