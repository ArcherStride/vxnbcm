// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
interface CrosshairRendererData {
	y: number;
	text: string;
}

interface ShowHoverData {
	/** Text is used for the hover box */
	text: string;
	showHover: true;
    hoverRemove: boolean;
}

interface NoHoverData {
	showHover: false;
}

interface AlertRendererDataBase {
	y: number;
	showHover: boolean;
	text?: string;
}

interface CrosshairButtonData {
	hoverColor: string;
	crosshairLabelIcon: Path2D[];
	hovering: boolean;
}

export type AlertRendererData = AlertRendererDataBase & (ShowHoverData | NoHoverData);

export interface IRendererData {
    alertIcon: Path2D[];
	alerts: AlertRendererData[];
	button: CrosshairButtonData | null;
	color: string;
	crosshair: CrosshairRendererData | null;
}
