export const AppError = (code: number, message: string) => { return { code: code, message: message } };

export interface AppError
{
    code: number,
    message: string
}