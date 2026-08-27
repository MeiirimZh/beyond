import { useState, useCallback } from "react";

import { useSQLiteContext } from "expo-sqlite";

import { Problem } from "../../types";

import { useFocusEffect } from "@react-navigation/native";

const useProblems = () => {
    const [ problems, setProblems ] = useState<Problem[]>([]);
    const [ loading, setLoading ] = useState<boolean>(true);
    const db = useSQLiteContext();

    const loadProblems = async () => {
        setLoading(true);

        try {
            const results = await db.getAllAsync<Problem>("SELECT * FROM problems ORDER BY id;");
            setProblems(results);
        }
        catch (error) {
            console.log("Failed to load table - problems:  ", error);
        }
        finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            loadProblems();
        }, [])
    );

    return { problems, setProblems, loadProblems, loading };
};

export default useProblems;