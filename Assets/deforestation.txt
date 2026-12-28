library(psych)
describe(data1$Rural)

plot(data1$Ag, data1$For, xlab = "Forest Area", ylab = "Agriculture Land")
OLS1<-lm(data1$For~data1$Ag)
summary(OLS1)
abline(OLS1, col= "blue")

plot(data1$Pop, data1$For, xlab = "Forest Area", ylab = "Population")
OLS2<-lm(data1$For~data1$Pop)
summary(OLS2)
abline(OLS2, col= "blue")

plot(data1$Terr, data1$For, xlab = "Forest Area", ylab = "Terrestrial Protections")
OLS3<-lm(data1$For~data1$Terr)
summary(OLS3)
abline(OLS3, col= "blue")

plot(data1$GDP, data1$For, xlab = "Forest Area", ylab = "GDP")
OLS4<-lm(data1$For~data1$GDP)
summary(OLS4)
abline(OLS4, col= "blue")

plot(data1$Urban, data1$For, xlab = "Forest Area", ylab = "Urban Population")
OLS5<-lm(data1$For~data1$Urban)
summary(OLS5)
abline(OLS5, col= "blue")

plot(data1$Rural, data1$For, xlab = "Forest Area", ylab = "Rural Population")
OLS6<-lm(data1$For~data1$Rural)
summary(OLS6)
abline(OLS6, col= "blue")

plot(data1$crop, data1$For, xlab = "Forest Area", ylab = "Permanant Cropland")
OLS7<-lm(data1$For~data1$crop)
summary(OLS7)
abline(OLS7, col= "blue")

plot(data1$manu,data1$For, xlab = "Forest Area", ylab = "Manufacturing")
OLS8<-lm(data1$For~data1$manu)
summary(OLS8)
abline(OLS8, col= "blue")

# Removing Scientific Notation
options(scipen = 999)

# Regression with just Agricultural Land as Independent
model1=lm(data1$For~data1$Ag)
summary(model1)

#Adding GDP + Pop to Model
model2=lm(data1$For~data1$Ag+data1$Pop+data1$GDP)
summary(model2)





























