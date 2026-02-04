import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

// Define the interface for a custom algorithm to ensure type safety.
interface CustomAlgorithm {
    id: string;
    name: string;
    description: string;
    pseudocode: string[];
    js: string;
    python: string;
    timeComplexity: string;
    spaceComplexity: string;
}

const AlgoForm = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [pseudocode, setPseudocode] = useState('');
    const [jsCode, setJsCode] = useState('');
    const [pythonCode, setPythonCode] = useState('');
    const [timeComplexity, setTimeComplexity] = useState('');
    const [spaceComplexity, setSpaceComplexity] = useState('');

    useEffect(() => {
        if (id) {
            try {
                const storedAlgos: CustomAlgorithm[] = JSON.parse(localStorage.getItem('customAlgorithms') || '[]');
                const algoToEdit = storedAlgos.find(algo => algo.id === id);
                if (algoToEdit) {
                    setName(algoToEdit.name);
                    setDescription(algoToEdit.description);
                    setPseudocode(algoToEdit.pseudocode.join('\n'));
                    setJsCode(algoToEdit.js);
                    setPythonCode(algoToEdit.python);
                    setTimeComplexity(algoToEdit.timeComplexity);
                    setSpaceComplexity(algoToEdit.spaceComplexity);
                }
            } catch (e) {
                console.error("Failed to load algorithm for editing", e);
            }
        }
    }, [id]);

    const handleSave = () => {
        const newAlgo: CustomAlgorithm = {
            id: id || `custom-${Date.now()}`,
            name,
            description,
            pseudocode: pseudocode.split('\n'),
            js: jsCode,
            python: pythonCode,
            timeComplexity,
            spaceComplexity
        };

        try {
            const storedAlgos: CustomAlgorithm[] = JSON.parse(localStorage.getItem('customAlgorithms') || '[]');
            let updatedAlgos: CustomAlgorithm[];

            if (id) {
                updatedAlgos = storedAlgos.map(algo => algo.id === id ? newAlgo : algo);
            } else {
                updatedAlgos = [...storedAlgos, newAlgo];
            }

            localStorage.setItem('customAlgorithms', JSON.stringify(updatedAlgos));
            navigate('/');
        } catch (e) {
            console.error("Failed to save custom algorithm", e);
            alert("Error saving algorithm. Please try again.");
        }
    };

    return (
        <div style={{ padding: 24, fontFamily: 'Arial, sans-serif' }}>
            <h1 style={{ textAlign: 'center', color: '#333' }}>{id ? 'Edit Algorithm' : 'Create New Algorithm'}</h1>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 800, margin: '0 auto' }}>
                <input
                    type="text"
                    placeholder="Algorithm Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{ padding: 10, borderRadius: 6, border: '1px solid #ccc' }}
                />
                <textarea
                    placeholder="Short Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    style={{ padding: 10, borderRadius: 6, border: '1px solid #ccc', minHeight: 80 }}
                />
                <textarea
                    placeholder="Pseudocode (one line per step)"
                    value={pseudocode}
                    onChange={(e) => setPseudocode(e.target.value)}
                    style={{ padding: 10, borderRadius: 6, border: '1px solid #ccc', minHeight: 150 }}
                />
                <textarea
                    placeholder="JavaScript Code"
                    value={jsCode}
                    onChange={(e) => setJsCode(e.target.value)}
                    style={{ padding: 10, borderRadius: 6, border: '1px solid #ccc', minHeight: 200 }}
                />
                <textarea
                    placeholder="Python Code"
                    value={pythonCode}
                    onChange={(e) => setPythonCode(e.target.value)}
                    style={{ padding: 10, borderRadius: 6, border: '1px solid #ccc', minHeight: 200 }}
                />
                <input
                    type="text"
                    placeholder="Time Complexity (e.g., O(n²))"
                    value={timeComplexity}
                    onChange={(e) => setTimeComplexity(e.target.value)}
                    style={{ padding: 10, borderRadius: 6, border: '1px solid #ccc' }}
                />
                <input
                    type="text"
                    placeholder="Space Complexity (e.g., O(n))"
                    value={spaceComplexity}
                    onChange={(e) => setSpaceComplexity(e.target.value)}
                    style={{ padding: 10, borderRadius: 6, border: '1px solid #ccc' }}
                />
                <button
                    onClick={handleSave}
                    style={{
                        padding: '12px 24px',
                        borderRadius: 8,
                        border: 'none',
                        background: '#10b981',
                        color: '#fff',
                        cursor: 'pointer',
                        fontSize: '1rem',
                        marginTop: 10
                    }}
                >
                    Save Algorithm
                </button>
            </div>
        </div>
    );
};

export default AlgoForm;