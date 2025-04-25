import axios from "axios";

export const URL_DEFAULT ='/mail/mail.php';


// Функция запроса для выполнения запроса на вход
export async function MailGo(data) {
    console.log(data);
    try {
        const response = await axios({
            method: 'POST',
            url: URL_DEFAULT,
            headers: {
                'Content-Type': 'application/json',
            },
            data: JSON.stringify(data),
        });
        console.log(response.data.success);
        
        return response.data.success;

    } catch (error) {
        console.error(error);
        throw error; // Передаем ошибку дальше
    }
}


export const URL_ADMIN = 'https://xn--73-6kchf2awx.xn--p1ai/api/api.php';
// функция по запросу информации о слайдаре
export async function SliderAdm() {
    let data = {type:"slideGET"}
    try {
        const response = await axios({
            method: 'POST',
            url: URL_ADMIN,
            headers: {
                'Content-Type': 'application/json',
            },
            data: JSON.stringify(data),
        });
        console.log(response.data);
        
        return response.data;

    } catch (error) {
        console.error(error);
        throw error; // Передаем ошибку дальше
    }
}
// функция по запросу информации о слайдаре
export async function HomeAdm() {
    let data = {type:"homeGET"}
    try {
        const response = await axios({
            method: 'POST',
            url: URL_ADMIN,
            headers: {
                'Content-Type': 'application/json',
            },
            data: JSON.stringify(data),
        });
        console.log(response.data);
        
        return response.data;

    } catch (error) {
        console.error(error);
        throw error; // Передаем ошибку дальше
    }
}

export async function saveSliderData(items) {
    const formData = new FormData();

    // Добавляем данные в FormData
    items.forEach((item, index) => {
        formData.append(`items[${index}][id]`, item.id);
        formData.append(`items[${index}][title]`, item.title);
        formData.append(`items[${index}][text1]`, item.text1);
        formData.append(`items[${index}][text2]`, item.text2);

        // Проверяем, есть ли файлы, и добавляем их
        if (item.img instanceof File) {
            formData.append(`items[${index}][img]`, item.img);
        }
        if (item.imgMob instanceof File) {
            formData.append(`items[${index}][imgMob]`, item.imgMob);
        }
    });

    try {
        const response = await axios.post(URL_ADMIN, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        console.log(response.data);
        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}