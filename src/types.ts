export type Page = 'home' | 'about' | 'products' | 'quality' | 'gallery' | 'contact'
export type NavigateFn = (page: Page, productId?: string) => void
