#DeepLearning 
## Definition
- A method used in [[Convolution]] of [[Convolutional Neural Networks]] to reduce the representation and make more manageable.
- Reduces the width and height of the input feature map while preserving important features.
- Prevents overfitting by retaining only dominant features and discarding redundant information.
- Decreases the number of parameters and computations required in the network.
- Makes representation approximately invariant to small translations in the input.
- Typically used between convolutional layers to downsample feature maps and retain dominant features.
- **Output layer calculation:**
	-  Input Size: $W_I \times H_I \times D$
	- Filter Size: $W_F \times H_F \times D \rightarrow \text{number of filters: } K$
	- Output Size: $W_O \times H_O \times D$
	- Padding: $P$, Stride: $S$
		- Padding is most of the time is 0
	- Calculation of output size from input and filter:
		- $W_O =  \huge \frac{W_I -W_F}{S}+1$
		- $H_O = \huge \frac{H_I -H_F}{S}+1$
		- Dimension of output -> $D$
## Types:
- **Max Pooling:**
    - Retains the maximum value in each pooling window.
    - Focuses on the most prominent features, useful for detecting sharp features like edges.
	![[Attachments/max_pooling.png]]
- **Average Pooling:**
    - Calculates the average of values in each pooling window.
    - Retains general information, often used in tasks requiring smooth feature representations.
    ![[Attachments/avarage_pooling.png]]
## Pros & Cons
- **Advantages:**
	- **Reduces Overfitting:**
	    - Focuses on essential features and discards noise.
	- **Efficient Computation:**
	    - Reduces the size of feature maps, lowering computational requirements.
	- **Translation Invariance:**
	    - Helps in making the network robust to small spatial translations.
- **Disadvantages**
	- **Information Loss:**
	    - May discard valuable spatial details during pooling.
	- **Lack of Adaptivity:**
	    - Pooling layers use fixed operations (e.g., max or average) and do not learn from data.