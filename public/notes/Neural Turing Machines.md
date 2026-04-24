#DeepLearning 
## Definition:
- Neural Turing Machines (NTMs) are a hybrid model that combines the pattern recognition capabilities of  [[Recurrent Neural Networks]] with the algorithmic flexibility of a Turing Machine.
- Designed to solve problems requiring memory and logic by augmenting a neural network with an external memory component.
## Properties:
- **External Memory**:
    - NTMs use a read-write memory mechanism that allows the model to store and retrieve information as needed.
- **Attention Mechanism**:
    - Memory operations are controlled by attention mechanisms that decide which part of the memory to read or write at each step.
## Process:
- **Input Processing**:
    - Input data is processed by a controller, typically a recurrent neural network (like an LSTM or GRU).
- **Memory Interaction**:
    - The controller interacts with the memory via:
		- **Reading**: Retrieves information from specific memory locations based on the attention mechanism.
        - **Writing**: Updates memory contents at targeted locations.
- **Output Generation**:
    - The controller produces an output based on the processed input and the information retrieved from memory.
## Advantages & Disadvantages:
- **Advantages:**
	- Combines algorithmic reasoning with neural network flexibility.
	- Excels at tasks requiring long-term memory and complex reasoning.
	- Can learn to perform tasks like sorting, copying, and associative recall.
- **Disadvantages**:
	- Computationally expensive due to the memory addressing mechanism.
	- Difficult to train due to high complexity and sensitivity to hyperparameters.
## Usage Areas:
- Algorithmic tasks like sorting, copying, or data manipulation.
- Question answering and reasoning tasks.
- Program synthesis and execution.