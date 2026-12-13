declare namespace CityDetails {
    export let country: string;

    export abstract class City {
        protected name?: string;
        protected state?: string;
        protected constructor(name:string,state:string);
        protected abstract displayCity(): void;
    }
    export function areas():void;
}
