import React from "react";
import CategoriesListElement from "./CategoriesListElement";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";


describe('CategoriesListElement', () => {
    const item = { id: 1, show: true, translations: { en: { name: 'Category 1' }, sl: { name: 'Kategorija 1' } } }
    const setActiveItem = jest.fn();

    it('exists in the document', () => {
        render(
            <MemoryRouter>
                <CategoriesListElement isActive={true} item={item} setActiveItem={setActiveItem} />
            </MemoryRouter>
        );

        const categoryElement = screen.getByText(item.translations.sl.name);
        expect(categoryElement).toBeInTheDocument();
    });

    it('has active button class when isActive is true', () => {
        render(
            <MemoryRouter>
                <CategoriesListElement isActive={true} item={item} setActiveItem={setActiveItem} />
            </MemoryRouter>
        );

        const component = document.getElementById('element1');
        expect(component).toHaveAttribute('class', 'button is-link is-fullwidth')
    });


    it('has inactive button class when isActive is false', () => {
        render(
            <MemoryRouter>
                <CategoriesListElement isActive={false} item={item} setActiveItem={setActiveItem} />
            </MemoryRouter>
        );

        const component = document.getElementById('element1');
        expect(component).toHaveAttribute('class', 'button is-light is-fullwidth')
    });

    it('has danger button class when show is false', () => {
        const hiddenItem = { ...item, show: false };

        render(
            <MemoryRouter>
                <CategoriesListElement isActive={true} item={hiddenItem} setActiveItem={setActiveItem} />
            </MemoryRouter>
        );

        const component = document.getElementById('element1');
        expect(component).toHaveAttribute('class', 'button is-danger is-fullwidth')
    });

    it('navigates to the category items page on double click', () => {
        render(
            <MemoryRouter initialEntries={['/food']}>
                <Routes>
                    <Route path="/food" element={<CategoriesListElement isActive={true} item={item} setActiveItem={setActiveItem} />} />
                    <Route path="/categories/:id" element={<div>Items page</div>} />
                </Routes>
            </MemoryRouter>
        );

        fireEvent.doubleClick(document.getElementById('element1'));

        expect(screen.getByText('Items page')).toBeInTheDocument();
    });
});