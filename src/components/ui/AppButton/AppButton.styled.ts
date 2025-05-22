import { AppButtonProps } from './AppButton';
import styled from 'styled-components';

import { borderRadius } from '@app/styles/constants';

import { buttonSizes, buttonVariants } from '@components/ui/constants';

export const StyledButton = styled.button<AppButtonProps>`
	border-radius: ${borderRadius.default};

	display: flex;
	align-items: center;
	justify-content: center;

	font-weight: 700;
	letter-spacing: 0;

	transition:
		color 0.5s ease-out,
		background-color 0.5s ease-out;

	${({ $size }) => ($size && buttonSizes[$size]) || buttonSizes['sm']}

	${({ $variant }) => ($variant && buttonVariants[$variant]) || buttonVariants['primary']}
`;

export const StyledChildrenWrapper = styled.span`
	display: flex;
	align-items: center;
	gap: 4px;
`;
