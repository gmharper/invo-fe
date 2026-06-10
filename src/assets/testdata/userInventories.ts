import { Inventory, InventorySlot, User } from '../../classes';

const UserInventories:Record<string, Inventory> = {
    'gmharper_movies': new Inventory({ 
        id: "gmharper_movies",
        name: "Movies",
        author: 'gmharper',
        color: "purple",
        type: 'watchlist',
        path: null,
        columns: 8,
        slots: [
            new InventorySlot({ idx: 0, tag: "gmharper_movies_0", item: 'tt0081505' }),
            new InventorySlot({ idx: 1, tag: "gmharper_movies_1", item: 'tt0062622' }),
            new InventorySlot({ idx: 2, tag: "gmharper_movies_2", item: 'tt0095016' }),
            new InventorySlot({ idx: 3, tag: "gmharper_movies_3", item: 'tt0073195' }),
            new InventorySlot({ idx: 4, tag: "gmharper_movies_4", item: 'tt0232500' }),
            new InventorySlot({ idx: 5, tag: "gmharper_movies_5", item: 'tt0117571' }),
            new InventorySlot({ idx: 6, tag: "gmharper_movies_6", item: 'tt0240772' }),
            new InventorySlot({ idx: 7, tag: "gmharper_movies_7", item: 'tt0314331' }),
            new InventorySlot({ idx: 8, tag: "gmharper_movies_8", item: 'tt0092099' }),
            new InventorySlot({ idx: 9, tag: "gmharper_movies_9", item: 'tt1375666' }),
            new InventorySlot({ idx: 10, tag: "gmharper_movies_10", item: 'tt0372784' }),
            new InventorySlot({ idx: 11, tag: "gmharper_movies_11", item: 'tt2294629' }),
            new InventorySlot({ idx: 12, tag: "gmharper_movies_12", item: 'tt0110357' }),
            new InventorySlot({ idx: 13, tag: "gmharper_movies_13", item: 'tt0114369' }),
            new InventorySlot({ idx: 14, tag: "gmharper_movies_14", item: 'tt6751668' }),
            new InventorySlot({ idx: 15, tag: "gmharper_movies_15", item: 'tt0079501' }),
            new InventorySlot({ idx: 16, tag: "gmharper_movies_16", item: 'tt0083658' }),
            new InventorySlot({ idx: 17, tag: "gmharper_movies_17", item: 'tt0060196' }),
            new InventorySlot({ idx: 18, tag: "gmharper_movies_18", item: 'tt0133093' }),
            new InventorySlot({ idx: 19, tag: "gmharper_movies_19", item: 'tt0017136' }),
            new InventorySlot({ idx: 20, tag: "gmharper_movies_20", item: 'tt0076759' }),
            new InventorySlot({ idx: 21, tag: "gmharper_movies_21", item: 'tt0107290' }),
            new InventorySlot({ idx: 22, tag: "gmharper_movies_22", item: 'tt0110912' }),
            new InventorySlot({ idx: 23, tag: "gmharper_movies_23", item: 'tt0105236' }),
            new InventorySlot({ idx: 24, tag: "gmharper_movies_24", item: 'tt0246578' }),
            new InventorySlot({ idx: 25, tag: "gmharper_movies_25", item: 'tt0111161' }),
            new InventorySlot({ idx: 26, tag: "gmharper_movies_26", item: 'tt0169547' }),
            new InventorySlot({ idx: 27, tag: "gmharper_movies_27", item: 'tt0084827' }),
            new InventorySlot({ idx: 28, tag: "gmharper_movies_28", item: 'tt0113497' }),
            new InventorySlot({ idx: 29, tag: "gmharper_movies_29", item: 'tt0024216' }),
            new InventorySlot({ idx: 30, tag: "gmharper_movies_30", item: 'tt2872718' }),
            new InventorySlot({ idx: 31, tag: "gmharper_movies_31", item: 'tt1049413' }),
            new InventorySlot({ idx: 32, tag: "gmharper_movies_32", item: 'tt0068646' }),
            new InventorySlot({ idx: 33, tag: "gmharper_movies_33", item: 'tt0078788' }),
            new InventorySlot({ idx: 34, tag: "gmharper_movies_34", item: 'tt0264464' }),
            new InventorySlot({ idx: 35, tag: "gmharper_movies_35", item: 'tt1670345' }),
            new InventorySlot({ idx: 36, tag: "gmharper_movies_36", item: 'tt0038650' }),
            new InventorySlot({ idx: 37, tag: "gmharper_movies_37", item: 'tt0099785' }),
            new InventorySlot({ idx: 38, tag: "gmharper_movies_38", item: 'tt0499549' }),
            new InventorySlot({ idx: 39, tag: "gmharper_movies_39", item: 'tt0209163' }),
            new InventorySlot({ idx: 40, tag: "gmharper_movies_40", item: 'tt0087332' }),
            new InventorySlot({ idx: 41, tag: "gmharper_movies_41", item: 'tt0075148' }),
            new InventorySlot({ idx: 42, tag: "gmharper_movies_42", item: 'tt0081398' }),
            new InventorySlot({ idx: 43, tag: "gmharper_movies_43", item: 'tt0075314' }),
            new InventorySlot({ idx: 44, tag: "gmharper_movies_44", item: 'tt0443706' }),
            new InventorySlot({ idx: 45, tag: "gmharper_movies_45", item: 'tt1457767' }),
            new InventorySlot({ idx: 46, tag: "gmharper_movies_46", item: 'tt0114709' }),
            new InventorySlot({ idx: 47, tag: "gmharper_movies_47", item: 'tt0371746' }),
            new InventorySlot({ idx: 48, tag: "gmharper_movies_48", item: 'tt0050083' }),
            new InventorySlot({ idx: 49, tag: "gmharper_movies_49", item: 'tt0088247' }),
            new InventorySlot({ idx: 50, tag: "gmharper_movies_50", item: 'tt2096673' }),
            new InventorySlot({ idx: 51, tag: "gmharper_movies_51", item: 'tt0034583' }),
            new InventorySlot({ idx: 52, tag: "gmharper_movies_52", item: 'tt0033467' }),
            new InventorySlot({ idx: 53, tag: "gmharper_movies_53", item: 'tt0047396' }),
            new InventorySlot({ idx: 54, tag: "gmharper_movies_54", item: 'tt0054331' }),
            new InventorySlot({ idx: 55, tag: "gmharper_movies_55", item: 'tt0043014' }),
            new InventorySlot({ idx: 56, tag: "gmharper_movies_56", item: 'tt0032138' }),
            new InventorySlot({ idx: 57, tag: "gmharper_movies_57", item: 'tt0286106' }),
            new InventorySlot({ idx: 58, tag: "gmharper_movies_58", item: 'tt0021814' }),
            new InventorySlot({ idx: 59, tag: "gmharper_movies_59", item: 'tt0482571' }),
        ]
    }),
    'gmharper_haikus': new Inventory({
        id: "gmharper_haikus",
        name: "Haikus",
        author: 'gmharper',
        color: "blue",
        type: 'book',
        path: null,
        columns: 6,
        slots: [
            new InventorySlot({ idx: 0, tag: "gmharper_haikus_0", item: '' }),
            new InventorySlot({ idx: 1, tag: "gmharper_haikus_1", item: '' }),
            new InventorySlot({ idx: 2, tag: "gmharper_haikus_2", item: '' }),
            new InventorySlot({ idx: 3, tag: "gmharper_haikus_3", item: '' }),
            new InventorySlot({ idx: 4, tag: "gmharper_haikus_4", item: '' }),
            new InventorySlot({ idx: 5, tag: "gmharper_haikus_5", item: '' }),
            new InventorySlot({ idx: 6, tag: "gmharper_haikus_6", item: '' }),
            new InventorySlot({ idx: 7, tag: "gmharper_haikus_7", item: '' }),
            new InventorySlot({ idx: 8, tag: "gmharper_haikus_8", item: '' }),
            new InventorySlot({ idx: 9, tag: "gmharper_haikus_9", item: '' }),
            new InventorySlot({ idx: 10, tag: "gmharper_haikus_10", item: '' }),
            new InventorySlot({ idx: 11, tag: "gmharper_haikus_11", item: '' }),
            new InventorySlot({ idx: 12, tag: "gmharper_haikus_12", item: '' }),
            new InventorySlot({ idx: 13, tag: "gmharper_haikus_13", item: '' }),
            new InventorySlot({ idx: 14, tag: "gmharper_haikus_14", item: '' }),
            new InventorySlot({ idx: 15, tag: "gmharper_haikus_15", item: '' }),
            new InventorySlot({ idx: 16, tag: "gmharper_haikus_16", item: '' }),
            new InventorySlot({ idx: 17, tag: "gmharper_haikus_17", item: '' }),
            new InventorySlot({ idx: 18, tag: "gmharper_haikus_18", item: '' }),
            new InventorySlot({ idx: 19, tag: "gmharper_haikus_19", item: '' }),
            new InventorySlot({ idx: 20, tag: "gmharper_haikus_20", item: '' }),
            new InventorySlot({ idx: 21, tag: "gmharper_haikus_21", item: '' }),
            new InventorySlot({ idx: 22, tag: "gmharper_haikus_22", item: '' }),
            new InventorySlot({ idx: 23, tag: "gmharper_haikus_23", item: '' }),
            new InventorySlot({ idx: 24, tag: "gmharper_haikus_24", item: '' }),
            new InventorySlot({ idx: 25, tag: "gmharper_haikus_25", item: '' }),
            new InventorySlot({ idx: 26, tag: "gmharper_haikus_26", item: '' }),
            new InventorySlot({ idx: 27, tag: "gmharper_haikus_27", item: '' }),
            new InventorySlot({ idx: 28, tag: "gmharper_haikus_28", item: '' }),
            new InventorySlot({ idx: 29, tag: "gmharper_haikus_29", item: '' }),
            new InventorySlot({ idx: 30, tag: "gmharper_haikus_30", item: '' }),
            new InventorySlot({ idx: 31, tag: "gmharper_haikus_31", item: '' })
        ]
    }),
    'gmharper_recipes': new Inventory({
        id: "gmharper_recipes",
        name: "Recipes",
        author: 'gmharper',
        color: "yellow",
        type: 'any',
        path: null,
        columns: 4,
        slots: [
            new InventorySlot({ idx: 0, tag: "gmharper_recipes_0", item: '' }),
            new InventorySlot({ idx: 1, tag: "gmharper_recipes_1", item: '' }),
            new InventorySlot({ idx: 2, tag: "gmharper_recipes_2", item: '' }),
            new InventorySlot({ idx: 3, tag: "gmharper_recipes_3", item: '' }),
            new InventorySlot({ idx: 4, tag: "gmharper_recipes_4", item: '' }),
            new InventorySlot({ idx: 5, tag: "gmharper_recipes_5", item: '' }),
            new InventorySlot({ idx: 6, tag: "gmharper_recipes_6", item: '' }),
            new InventorySlot({ idx: 7, tag: "gmharper_recipes_7", item: '' }),
            new InventorySlot({ idx: 8, tag: "gmharper_recipes_8", item: '' }),
            new InventorySlot({ idx: 9, tag: "gmharper_recipes_9", item: '' }),
            new InventorySlot({ idx: 10, tag: "gmharper_recipes_10", item: '' }),
            new InventorySlot({ idx: 11, tag: "gmharper_recipes_11", item: '' }),
            new InventorySlot({ idx: 12, tag: "gmharper_recipes_12", item: '' }),
            new InventorySlot({ idx: 13, tag: "gmharper_recipes_13", item: '' }),
            new InventorySlot({ idx: 14, tag: "gmharper_recipes_14", item: '' }),
            new InventorySlot({ idx: 15, tag: "gmharper_recipes_15", item: '' }),
        ]
    }),
    'gmharper_dnd_spells': new Inventory({
        id: 'gmharper_dnd_spells',
        name: 'DnD',
        author: 'gmharper',
        color: '',
        type: 'api',
        path: 'https://www.dnd5eapi.co/api/2014/spells/',
        columns: 8,
        slots: [
            new InventorySlot({ idx: 0, tag: 'gmharper_dnd_spells_0', item: 'dnd2014_acid_arrow' }),
            new InventorySlot({ idx: 1, tag: 'gmharper_dnd_spells_1', item: 'dnd2014_acid_splash' }),
            new InventorySlot({ idx: 2, tag: 'gmharper_dnd_spells_2', item: 'dnd2014_aid' }),
            new InventorySlot({ idx: 3, tag: 'gmharper_dnd_spells_3', item: 'dnd2014_animal_friendship' }),
            new InventorySlot({ idx: 4, tag: 'gmharper_dnd_spells_4', item: 'dnd2014_animate_dead' }),
            new InventorySlot({ idx: 5, tag: 'gmharper_dnd_spells_5', item: 'dnd2014_barkskin' }),
            new InventorySlot({ idx: 6, tag: 'gmharper_dnd_spells_6', item: 'dnd2014_branding_smite' }),
            new InventorySlot({ idx: 7, tag: 'gmharper_dnd_spells_7', item: 'dnd2014_clone' }),
            new InventorySlot({ idx: 8, tag: 'gmharper_dnd_spells_8', item: 'dnd2014_color_spray' }),
            new InventorySlot({ idx: 9, tag: 'gmharper_dnd_spells_9', item: 'dnd2014_counterspell' }),
            new InventorySlot({ idx: 10, tag: 'gmharper_dnd_spells_10', item: 'dnd2014_detect_magic' }),
            new InventorySlot({ idx: 11, tag: 'gmharper_dnd_spells_11', item: 'dnd2014_disintegrate' }),
            new InventorySlot({ idx: 12, tag: 'gmharper_dnd_spells_12', item: 'dnd2014_earthquake' }),
            new InventorySlot({ idx: 13, tag: 'gmharper_dnd_spells_13', item: 'dnd2014_entangle' }),
            new InventorySlot({ idx: 14, tag: 'gmharper_dnd_spells_14', item: 'dnd2014_fire_bolt' }),
            new InventorySlot({ idx: 15, tag: 'gmharper_dnd_spells_15', item: 'dnd2014_glibness' }),
            new InventorySlot({ idx: 16, tag: 'gmharper_dnd_spells_16', item: 'dnd2014_haste' }),
            new InventorySlot({ idx: 17, tag: 'gmharper_dnd_spells_17', item: 'dnd2014_heal' }),
            new InventorySlot({ idx: 18, tag: 'gmharper_dnd_spells_18', item: 'dnd2014_identify' }),
            new InventorySlot({ idx: 19, tag: 'gmharper_dnd_spells_19', item: 'dnd2014_insect_plague' }),
            new InventorySlot({ idx: 20, tag: 'gmharper_dnd_spells_20', item: 'dnd2014_knock' }),
            new InventorySlot({ idx: 21, tag: 'gmharper_dnd_spells_21', item: 'dnd2014_levitate' }),
            new InventorySlot({ idx: 22, tag: 'gmharper_dnd_spells_22', item: 'dnd2014_light' }),
            new InventorySlot({ idx: 23, tag: 'gmharper_dnd_spells_23', item: 'dnd2014_magic_circle' }),
            new InventorySlot({ idx: 24, tag: 'gmharper_dnd_spells_24', item: 'dnd2014_moonbeam' }),
            new InventorySlot({ idx: 25, tag: 'gmharper_dnd_spells_25', item: 'dnd2014_passwall' }),
            new InventorySlot({ idx: 26, tag: 'gmharper_dnd_spells_26', item: 'dnd2014_regenerate' }),
            new InventorySlot({ idx: 27, tag: 'gmharper_dnd_spells_27', item: 'dnd2014_resurrection' }),
            new InventorySlot({ idx: 28, tag: 'gmharper_dnd_spells_28', item: 'dnd2014_sacred_flame' }),
            new InventorySlot({ idx: 29, tag: 'gmharper_dnd_spells_29', item: 'dnd2014_shield' }),
            new InventorySlot({ idx: 30, tag: 'gmharper_dnd_spells_30', item: 'dnd2014_sleep' }),
            new InventorySlot({ idx: 31, tag: 'gmharper_dnd_spells_31', item: 'dnd2014_telekinesis' }),
            new InventorySlot({ idx: 32, tag: 'gmharper_dnd_spells_32', item: 'dnd2014_teleport' }),
            new InventorySlot({ idx: 33, tag: 'gmharper_dnd_spells_33', item: 'dnd2014_vampiric_touch' }),
            new InventorySlot({ idx: 34, tag: 'gmharper_dnd_spells_34', item: 'dnd2014_wall_of_ice' })
        ]
    }),
    'gmharper_images1': new Inventory({
        id: 'gmharper_images1',
        name: 'Images 1',
        author: 'gmharper',
        color: '',
        type: 'imageset',
        path: null,
        columns: 6,
        slots: [
            new InventorySlot({ idx: 0, tag: 'gmharper_images1_0', item: '' }),
            new InventorySlot({ idx: 1, tag: 'gmharper_images1_1', item: '' }),
            new InventorySlot({ idx: 2, tag: 'gmharper_images1_2', item: '' }),
            new InventorySlot({ idx: 3, tag: 'gmharper_images1_3', item: '' }),
            new InventorySlot({ idx: 4, tag: 'gmharper_images1_4', item: '' }),
            new InventorySlot({ idx: 5, tag: 'gmharper_images1_5', item: '' }),
            new InventorySlot({ idx: 6, tag: 'gmharper_images1_6', item: '' }),
            new InventorySlot({ idx: 7, tag: 'gmharper_images1_7', item: '' }),
            new InventorySlot({ idx: 8, tag: 'gmharper_images1_8', item: '' }),
            new InventorySlot({ idx: 9, tag: 'gmharper_images1_9', item: '' }),
            new InventorySlot({ idx: 10, tag: 'gmharper_images1_10', item: '' }),
            new InventorySlot({ idx: 11, tag: 'gmharper_images1_11', item: '' }),
            new InventorySlot({ idx: 12, tag: 'gmharper_images1_12', item: '' }),
            new InventorySlot({ idx: 13, tag: 'gmharper_images1_13', item: '' }),
            new InventorySlot({ idx: 14, tag: 'gmharper_images1_14', item: '' }),
            new InventorySlot({ idx: 15, tag: 'gmharper_images1_15', item: '' }),
            new InventorySlot({ idx: 16, tag: 'gmharper_images1_16', item: '' }),
            new InventorySlot({ idx: 17, tag: 'gmharper_images1_17', item: '' }),
            new InventorySlot({ idx: 18, tag: 'gmharper_images1_18', item: '' }),
            new InventorySlot({ idx: 19, tag: 'gmharper_images1_19', item: '' }),
            new InventorySlot({ idx: 20, tag: 'gmharper_images1_20', item: '' }),
            new InventorySlot({ idx: 21, tag: 'gmharper_images1_21', item: '' }),
            new InventorySlot({ idx: 22, tag: 'gmharper_images1_22', item: '' }),
            new InventorySlot({ idx: 23, tag: 'gmharper_images1_23', item: '' }),
            new InventorySlot({ idx: 24, tag: 'gmharper_images1_24', item: '' }),
            new InventorySlot({ idx: 25, tag: 'gmharper_images1_25', item: '' }),
            new InventorySlot({ idx: 26, tag: 'gmharper_images1_26', item: '' }),
            new InventorySlot({ idx: 27, tag: 'gmharper_images1_27', item: '' }),
            new InventorySlot({ idx: 28, tag: 'gmharper_images1_28', item: '' }),
            new InventorySlot({ idx: 29, tag: 'gmharper_images1_29', item: '' }),
            new InventorySlot({ idx: 30, tag: 'gmharper_images1_30', item: '' }),
            new InventorySlot({ idx: 31, tag: 'gmharper_images1_31', item: '' })
        ]
    }),
    'gmharper_functions': new Inventory({
        id: 'gmharper_functions',
        name: 'Functions',
        author: 'gmharper',
        color: '',
        type: 'codebase',
        path: null,
        columns: 6,
        slots: [
            new InventorySlot({ idx: 0, tag: 'gmharper_functions_0', item: '' }),
            new InventorySlot({ idx: 1, tag: 'gmharper_functions_1', item: '' }),
            new InventorySlot({ idx: 2, tag: 'gmharper_functions_2', item: '' }),
            new InventorySlot({ idx: 3, tag: 'gmharper_functions_3', item: '' }),
            new InventorySlot({ idx: 4, tag: 'gmharper_functions_4', item: '' }),
            new InventorySlot({ idx: 5, tag: 'gmharper_functions_5', item: '' }),
            new InventorySlot({ idx: 6, tag: 'gmharper_functions_6', item: '' }),
            new InventorySlot({ idx: 7, tag: 'gmharper_functions_7', item: '' }),
            new InventorySlot({ idx: 8, tag: 'gmharper_functions_8', item: '' }),
            new InventorySlot({ idx: 9, tag: 'gmharper_functions_9', item: '' }),
            new InventorySlot({ idx: 10, tag: 'gmharper_functions_10', item: '' }),
            new InventorySlot({ idx: 11, tag: 'gmharper_functions_11', item: '' }),
            new InventorySlot({ idx: 12, tag: 'gmharper_functions_12', item: '' }),
            new InventorySlot({ idx: 13, tag: 'gmharper_functions_13', item: '' }),
            new InventorySlot({ idx: 14, tag: 'gmharper_functions_14', item: '' }),
            new InventorySlot({ idx: 15, tag: 'gmharper_functions_15', item: '' })
        ]
    }),
    'gmharper_react_components': new Inventory({
        id: 'gmharper_react_components',
        name: 'React Components',
        author: 'gmharper',
        color: '',
        type: 'codebase',
        path: null,
        columns: 6,
        slots: [
            new InventorySlot({ idx: 0, tag: 'gmharper_react_components_0', item: '' }),
            new InventorySlot({ idx: 1, tag: 'gmharper_react_components_1', item: '' }),
            new InventorySlot({ idx: 2, tag: 'gmharper_react_components_2', item: '' }),
            new InventorySlot({ idx: 3, tag: 'gmharper_react_components_3', item: '' }),
            new InventorySlot({ idx: 4, tag: 'gmharper_react_components_4', item: '' }),
            new InventorySlot({ idx: 5, tag: 'gmharper_react_components_5', item: '' }),
            new InventorySlot({ idx: 6, tag: 'gmharper_react_components_6', item: '' }),
            new InventorySlot({ idx: 7, tag: 'gmharper_react_components_7', item: '' }),
            new InventorySlot({ idx: 8, tag: 'gmharper_react_components_8', item: '' }),
            new InventorySlot({ idx: 9, tag: 'gmharper_react_components_9', item: '' }),
            new InventorySlot({ idx: 10, tag: 'gmharper_react_components_10', item: '' }),
            new InventorySlot({ idx: 11, tag: 'gmharper_react_components_11', item: '' }),
            new InventorySlot({ idx: 12, tag: 'gmharper_react_components_12', item: '' }),
            new InventorySlot({ idx: 13, tag: 'gmharper_react_components_13', item: '' }),
            new InventorySlot({ idx: 14, tag: 'gmharper_react_components_14', item: '' }),
            new InventorySlot({ idx: 15, tag: 'gmharper_react_components_15', item: '' })
        ]
    }),
    'gmharper_todo': new Inventory({
        id: 'gmharper_todo',
        name: 'To-Do',
        author: 'gmharper',
        collaborators: new Set(['adentoom', 'jadira']),
        color: '',
        type: 'any',
        path: null,
        columns: 6,
        slots: [
            new InventorySlot({ idx: 0, tag: 'gmharper_todo_0', item: 'drag_and_drop' }),

            new InventorySlot({ idx: 1, tag: 'gmharper_todo_1', item: 'custom_props' }),

            new InventorySlot({ idx: 2, tag: 'gmharper_todo_2', item: 'api_endpoints' }),

            new InventorySlot({ idx: 3, tag: 'gmharper_todo_3', item: 'comments' }),

            new InventorySlot({ idx: 4, tag: 'gmharper_todo_4', item: 'history' }),

            new InventorySlot({ idx: 5, tag: 'gmharper_todo_5', item: 'convert_item_to_json' }),

            new InventorySlot({ idx: 6, tag: 'gmharper_todo_6', item: 'download_item_as_json' }),

            new InventorySlot({ idx: 7, tag: 'gmharper_todo_7', item: 'download_inventory_as_csv' }),

            new InventorySlot({ idx: 8, tag: 'gmharper_todo_8', item: 'download_inventory_as_json' }),

            new InventorySlot({ idx: 9, tag: 'gmharper_todo_9', item: 'import_from_csv' }),

            new InventorySlot({ idx: 10, tag: 'gmharper_todo_10', item: 'functions' }),

            new InventorySlot({ idx: 11, tag: 'gmharper_todo_11', item: 'react_components' }),

            new InventorySlot({ idx: 12, tag: 'gmharper_todo_12', item: 'html_components' }),

            new InventorySlot({ idx: 13, tag: 'gmharper_todo_13', item: 'user_profile' }),
            
            new InventorySlot({ idx: 14, tag: 'gmharper_todo_14', item: 'calendar_inventory' }),
            
            new InventorySlot({ idx: 15, tag: 'gmharper_todo_15', item: 'routes' }),

            new InventorySlot({ idx: 16, tag: 'gmharper_todo_16', item: 'documentation' }),

            new InventorySlot({ idx: 17, tag: 'gmharper_todo_17', item: 'last_modified' }),

            new InventorySlot({ idx: 18, tag: 'gmharper_todo_18', item: 'permissions_and_access' }),

            new InventorySlot({ idx: 19, tag: 'gmharper_todo_19', item: 'sharing' }),

            new InventorySlot({ idx: 20, tag: 'gmharper_todo_20', item: 'create_new_inventory' }),

            new InventorySlot({ idx: 21, tag: 'gmharper_todo_21', item: 'fix_api_data' }),
            
            new InventorySlot({ idx: 22, tag: 'gmharper_todo_22', item: 'send_to_inventory' }),

            new InventorySlot({ idx: 23, tag: 'gmharper_todo_23', item: 'copy_and_paste' }),

            new InventorySlot({ idx: 24, tag: 'gmharper_todo_24', item: 'url_picker' }),

            new InventorySlot({ idx: 25, tag: 'gmharper_todo_25', item: 'icon_url_picker' }),
            
            new InventorySlot({ idx: 26, tag: 'gmharper_todo_26', item: 'tags' }),

            new InventorySlot({ idx: 27, tag: 'gmharper_todo_27', item: 'priority_and_progress' }),

            new InventorySlot({ idx: 28, tag: 'gmharper_todo_28', item: 'add_collaborator' }),

            new InventorySlot({ idx: 29, tag: 'gmharper_todo_29', item: 'slot_indicators' }),

            new InventorySlot({ idx: 30, tag: 'gmharper_todo_30', item: 'sidebar' }),

            new InventorySlot({ idx: 31, tag: 'gmharper_todo_31', item: 'quick_tasks' }),

            new InventorySlot({ idx: 32, tag: 'gmharper_todo_32', item: 'github' }),

            new InventorySlot({ idx: 33, tag: 'gmharper_todo_33', item: 'automation' }),

            new InventorySlot({ idx: 34, tag: 'gmharper_todo_34', item: 'alerts' }),

            new InventorySlot({ idx: 35, tag: 'gmharper_todo_35', item: 'close_item' }),

            new InventorySlot({ idx: 36, tag: 'gmharper_todo_36', item: 'unique_ids' }),

            new InventorySlot({ idx: 37, tag: 'gmharper_todo_37', item: 'authentication' }),        

            new InventorySlot({ idx: 38, tag: 'gmharper_todo_38', item: 'browse' }),

            new InventorySlot({ idx: 39, tag: 'gmharper_todo_39', item: 'sql_backend' }),

            new InventorySlot({ idx: 40, tag: 'gmharper_todo_40', item: 'create_new_item' }),

            new InventorySlot({ idx: 41, tag: 'gmharper_todo_41', item: 'mini_inventory' }),

            new InventorySlot({ idx: 42, tag: 'gmharper_todo_42', item: 'cascading_menus' }),

            new InventorySlot({ idx: 43, tag: 'gmharper_todo_43', item: 'inventory_sorting' })
        ]
    })
};


// NEED TO CONVERT INVENTORIES TO BE SUITABLE FOR USE IN ZUSTAND STORE (because we can't store class instances)
interface StoredInventory {
    id:string,
    name:string|null,
    type:string
};

interface InventoryPartial {
    name:string|null,
    type:string
};

function convertInventory(inventory:Inventory):StoredInventory {
    const convertedInventory = {
        ...inventory
    };

    return convertedInventory;
};

const ConvertedInventories:Map<string, StoredInventory> = new Map(
    Object.entries(UserInventories).map(([key, inventory]) => 
        [key, convertInventory(inventory)]
    )
);

const InventoriesPartial:Map<string, InventoryPartial> = new Map(
    Object.entries(UserInventories).map(([key, inventory]) =>
        [key, { name: inventory.name, type: inventory.type }]    
    )
);

export { 
    ConvertedInventories, InventoriesPartial, 
    type StoredInventory, type InventoryPartial 
};