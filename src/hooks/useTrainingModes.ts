import { useState, useCallback } from "react";

import { useSQLiteContext } from "expo-sqlite";

import { TrainingModeDB } from "../../types";

import { useFocusEffect } from "@react-navigation/native";

const useTrainingModes = () => {
    const [ trainingModes, setTrainingModes ] = useState<TrainingModeDB[]>([]);
    const [ loading, setLoading ] = useState<boolean>(true);
    const db = useSQLiteContext();

    const loadTrainingModes = async () => {
        setLoading(true);

        try {
            const results = await db.getAllAsync<TrainingModeDB>("SELECT * FROM training_modes ORDER BY id;");
            setTrainingModes(results);
        }
        catch (error) {
            console.log("Failed to load table - training modes:  ", error);
        }
        finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            loadTrainingModes();
        }, [])
    );

    return { trainingModes, setTrainingModes, loadTrainingModes, loading };
};

export default useTrainingModes;