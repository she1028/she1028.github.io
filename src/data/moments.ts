export interface Moment {
    title: string;
    place: string;
    date?: string;
    desc?: string;
    // paths inside public/, e.g. 'pics/pic_n_go.jpg'
    photos?: string[];
}

// add a date, desc, or photos to an entry and the card shows them
export const MOMENTS: Moment[] = [
    {
        title: 'Pick n Go Farm',
        place: 'Padre Garcia, Batangas',
        photos: ['pics/pic_n_go.jpg'],
    },
    {
        title: 'Department of Agriculture',
        place: 'Lipa City, Batangas',
        photos: ['pics/DA.jpg'],
    },
];
