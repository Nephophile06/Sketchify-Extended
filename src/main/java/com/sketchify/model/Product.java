package com.sketchify.model;

public class Product {
    private int productId;
    private int categoryId;
    private String categorySlug;
    private String categoryName;
    private String slug;
    private String title;
    private String shortDesc;
    private String howToUse;
    private double priceBdt;
    private int stockQty;
    private boolean inStock;
    private String skillLevel;
    private double rating;
    private String badgeLabel;
    private String imagePath;
    private int imageWidth;
    private int imageHeight;
    private String imageAlt;
    private String toneClass;
    private boolean featured;
    private boolean starterKit;

    public int getProductId() { return productId; }
    public void setProductId(int productId) { this.productId = productId; }
    public int getCategoryId() { return categoryId; }
    public void setCategoryId(int categoryId) { this.categoryId = categoryId; }
    public String getCategorySlug() { return categorySlug; }
    public void setCategorySlug(String categorySlug) { this.categorySlug = categorySlug; }
    public String getCategoryName() { return categoryName; }
    public void setCategoryName(String categoryName) { this.categoryName = categoryName; }
    public String getSlug() { return slug; }
    public void setSlug(String slug) { this.slug = slug; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getShortDesc() { return shortDesc; }
    public void setShortDesc(String shortDesc) { this.shortDesc = shortDesc; }
    public String getHowToUse() { return howToUse; }
    public void setHowToUse(String howToUse) { this.howToUse = howToUse; }
    public double getPriceBdt() { return priceBdt; }
    public void setPriceBdt(double priceBdt) { this.priceBdt = priceBdt; }
    public int getStockQty() { return stockQty; }
    public void setStockQty(int stockQty) { this.stockQty = stockQty; }
    public boolean isInStock() { return inStock; }
    public void setInStock(boolean inStock) { this.inStock = inStock; }
    public String getSkillLevel() { return skillLevel; }
    public void setSkillLevel(String skillLevel) { this.skillLevel = skillLevel; }
    public double getRating() { return rating; }
    public void setRating(double rating) { this.rating = rating; }
    public String getBadgeLabel() { return badgeLabel; }
    public void setBadgeLabel(String badgeLabel) { this.badgeLabel = badgeLabel; }
    public String getImagePath() { return imagePath; }
    public void setImagePath(String imagePath) { this.imagePath = imagePath; }
    public int getImageWidth() { return imageWidth; }
    public void setImageWidth(int imageWidth) { this.imageWidth = imageWidth; }
    public int getImageHeight() { return imageHeight; }
    public void setImageHeight(int imageHeight) { this.imageHeight = imageHeight; }
    public String getImageAlt() { return imageAlt; }
    public void setImageAlt(String imageAlt) { this.imageAlt = imageAlt; }
    public String getToneClass() { return toneClass; }
    public void setToneClass(String toneClass) { this.toneClass = toneClass; }
    public boolean isFeatured() { return featured; }
    public void setFeatured(boolean featured) { this.featured = featured; }
    public boolean isStarterKit() { return starterKit; }
    public void setStarterKit(boolean starterKit) { this.starterKit = starterKit; }
}
