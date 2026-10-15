import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
export { v4 as uuid } from 'uuid';

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChild<T> = T extends { child?: any } ? Omit<T, 'child'> : T;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChildren<T> = T extends { children?: any } ? Omit<T, 'children'> : T;
export type WithoutChildrenOrChild<T> = WithoutChildren<WithoutChild<T>>;
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & {
	ref?: U | null;
};

export type Size = 'xs' | 'sm' | 'default' | 'lg';
export type IconSize = 'icon-xs' | 'icon-sm' | 'icon' | 'icon-lg';
export function sizeToIconSize(size: Size): IconSize {
	if (size === 'xs') return 'icon-xs';
	if (size === 'sm') return 'icon-sm';
	if (size === 'lg') return 'icon-lg';
	return 'icon';
}

export const buttonish = {
	base: "rounded-md border text-sm shadow-xs [&_svg:not([class*='size-'])]:size-4",
	default: 'h-8',
	xs: 'h-6 text-xs',
	sm: 'h-7',
	lg: 'h-10 text-base',
	icon: 'size-8',
	'icon-xs': "size-6 [&_svg:not([class*='size-'])]:size-3",
	'icon-sm': 'size-7',
	'icon-lg': 'size-10'
};

export function clamp(min: number | undefined, n: number, max: number | undefined): number {
	if (min !== undefined && n < min) return min;
	if (max !== undefined && n > max) return max;
	return n;
}

export function padZeroesRight(n: number, decimalPlaces: number) {
	if (decimalPlaces === 0) return n.toString();
	if (n === Math.round(n)) {
		let result = n.toString();
		result += '.';
		for (let i = 0; i < decimalPlaces; i++) result += '0';
		return result;
	}
	let result = n.toString();
	const toFill = decimalPlaces - result.split('.')[1].length;
	for (let i = 0; i < toFill; i++) result += '0';
	return result;
}

export function padZeroesLeft(n: number, preDecimalPlaces: number): string {
	let startingLength = Math.round(n).toString().length;
	let result = '';
	while (result.length + startingLength < preDecimalPlaces) result += '0';
	return result + n.toString();
}

export function formatNum(
	value: number,
	fractionDigits: number = 0,
	wholeDigits: number = 1
): string {
	let result = value.toFixed(fractionDigits);
	const numLeadingZeroes = Math.max(wholeDigits - value.toFixed(0).length, 0);
	for (let i = 0; i < numLeadingZeroes; i++) result = '0' + result;
	return result;
}

export function sign(x: number): 1 | -1 {
	if (x < 0) return -1;
	return 1;
}

export function rand(min: number, max: number): number {
	return Math.floor(Math.random() * (max - min + 1)) + min;
}
