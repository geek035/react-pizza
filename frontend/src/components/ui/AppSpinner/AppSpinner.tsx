import { StyledAppSpinner } from './AppSpinner.styled';

export type AppSpinnerProps = {
	$show: boolean;
};
export const AppSpinner = ({ $show }: AppSpinnerProps) => {
	return <StyledAppSpinner $show={$show} />;
};
