// Create 3x3 matrix inputs
function createMatrix(containerId) {
    const container = document.getElementById(containerId);
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            let input = document.createElement("input");
            input.type = "number";
            input.value = 0;
            container.appendChild(input);
        }
        container.appendChild(document.createElement("br"));
    }
}

// Initialize matrices
createMatrix("matrixA");
createMatrix("matrixB");
createMatrix("resultMatrix");

// Read matrix values into array
function getMatrixValues(containerId) {
    const inputs = document
        .getElementById(containerId)
        .getElementsByTagName("input");

    let matrix = [[], [], []];
    let index = 0;

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            matrix[i][j] = Number(inputs[index++].value);
        }
    }
    return matrix;
}

// Display result matrix
function displayMatrix(matrix) {
    const inputs = document
        .getElementById("resultMatrix")
        .getElementsByTagName("input");

    let index = 0;
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            inputs[index++].value = matrix[i][j];
        }
    }
}

// Matrix Addition
function addMatrices() {
    let A = getMatrixValues("matrixA");
    let B = getMatrixValues("matrixB");
    let result = [[], [], []];

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            result[i][j] = A[i][j] + B[i][j];
        }
    }
    displayMatrix(result);
}

// Matrix Subtraction
function subtractMatrices() {
    let A = getMatrixValues("matrixA");
    let B = getMatrixValues("matrixB");
    let result = [[], [], []];

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            result[i][j] = A[i][j] - B[i][j];
        }
    }
    displayMatrix(result);
}

// Matrix Multiplication
function multiplyMatrices() {
    let A = getMatrixValues("matrixA");
    let B = getMatrixValues("matrixB");

    let result = [
        [0, 0, 0],
        [0, 0, 0],
        [0, 0, 0]
    ];

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            for (let k = 0; k < 3; k++) {
                result[i][j] += A[i][k] * B[k][j];
            }
        }
    }
    displayMatrix(result);
}

// Matrix Division (Element-wise)
function divideMatrices() {
    let A = getMatrixValues("matrixA");
    let B = getMatrixValues("matrixB");
    let result = [[], [], []];

    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            result[i][j] = B[i][j] !== 0
                ? (A[i][j] / B[i][j]).toFixed(2)
                : "∞";
        }
    }
    displayMatrix(result);
}
