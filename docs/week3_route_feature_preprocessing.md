# Week 3: Route Feature Analysis and Preprocessing

## 1. Route Data Quality Assessment

The route dataset contains 50 records. The analysis identified six repeated source-destination pairs with different route attributes. These records were retained because they represent distinct shipping routes.

The dataset contains no missing values and no duplicate route IDs.

## 2. GNN Route Feature Selection

Selected six numerical and two categorical features for route representation. These features capture route characteristics and transportation-related information.

## 3. Feature Encoding and Scaling

Applied categorical feature encoding and numerical feature scaling to prepare the route data for GNN processing.

The resulting route feature matrix contains 50 records and 15 features.

## 4. PyTorch Tensor Conversion

Converted the processed route feature matrix into a PyTorch tensor.

- Tensor shape: 50 × 15
- Feature validation: Passed
- Route records: 50

## Conclusion

Route data quality assessment, feature selection, encoding, scaling and tensor conversion were completed successfully. The processed route features are ready for integration into the heterogeneous graph.