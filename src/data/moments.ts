export interface Moment {
    // used in the url of the photos page, e.g. #journey/pick-n-go-farm
    id: string;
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
        id: 'pick-n-go-farm',
        title: 'Pick n Go Farm',
        place: 'Padre Garcia, Batangas',
        date: '2026',
        desc: 'Met the farm team to learn how they grow corn and the challenges they face, to guide the design of MaizeNex.',
        photos: ['pics/pic_n_go.jpg', 'pics/pick-n-go-2.jpg', 'pics/pick-n-go-3.jpg'],
    },
    {
        id: 'department-of-agriculture',
        title: 'Department of Agriculture',
        place: 'Lipa City, Batangas',
        date: '2026',
        desc: 'Consulted the Corn Program staff for technical guidance on corn nutrient deficiencies.',
        photos: ['pics/DA.jpg', 'pics/DA-2.jpg'],
    },
];
