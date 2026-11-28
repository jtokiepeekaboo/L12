// Line 1: Creates a list called "datasource" (our box of cards)
const datasource = [
    {
        // Line 3-6: The cards inside the "Electric" divider
        data: [
            {name: 'Pikachu', card: '25'}, // Card 1: Name is Pikachu, card picture #25
            {name: 'Raichu', card: '26'},
        ],
        // Line 7: Label & colors for the yellow Electric banner
        title: "Electric", bgcolor: 'yellow', icon_name: 'bolt', icon_color: 'goldenrod',
    },
    {
        // Line 10-12: The cards inside the "Fire" divider
        data: [{name: 'Charmeleon', card: '5'},
            {name: 'Charizard', card: '6'},
        ],
        // Line 13: Label & colors for the red Fire banner
        title: "Fire", bgcolor: 'red', icon_name: 'fire', icon_color: 'darkred',
    }
];
// Line 17: Unlocks the box so Home, Add, and Edit can open it
export {datasource};